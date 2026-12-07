"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { Resend } from "resend";

import {
  type BillingPeriod,
  type TierId,
  computePricing,
  formatEu,
  getTierById,
  meseci,
} from "./_components/pricing-data";
import {
  DVISION_COOKIE_NAME,
  createSessionToken,
  hasValidDvisionSession,
  verifyDvisionPassword,
} from "./_lib/auth";

export type UnlockState = {
  status: "idle" | "error" | "success";
  message: string;
};

export type PersistedSelection = {
  tierId: TierId;
  tierName: string;
  period: BillingPeriod;
  months: number;
  baseTotal: number;
  discountPercent: number;
  finalTotal: number;
  note?: string;
  selectedAt: number;
};

export type ConfirmSelectionResult =
  | {
      ok: true;
      selection: PersistedSelection;
      emailSent: boolean;
      convexSaved: boolean;
      warning?: string;
    }
  | {
      ok: false;
      error: string;
    };

function getEnigmaitConvexClient(): ConvexHttpClient | null {
  const url =
    process.env.NEXT_PUBLIC_ENIGMAIT_CONVEX_URL?.trim() ||
    process.env.NEXT_PUBLIC_DVISION_CONVEX_URL?.trim();
  if (!url) return null;
  return new ConvexHttpClient(url);
}

export async function unlockDvisionAction(
  _prev: UnlockState,
  formData: FormData
): Promise<UnlockState> {
  const password = String(formData.get("password") ?? "");

  if (!password.trim()) {
    return { status: "error", message: "Unesite pristupnu šifru." };
  }

  if (!verifyDvisionPassword(password)) {
    return { status: "error", message: "Šifra nije ispravna. Pokušajte ponovo." };
  }

  const token = createSessionToken();
  if (!token) {
    return {
      status: "error",
      message: "Pristupna šifra nije konfigurisana na serveru.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(DVISION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/dvision",
    maxAge: 60 * 60 * 24 * 30,
  });

  revalidatePath("/dvision");
  return { status: "success", message: "Pristup odobren." };
}

export async function lockDvisionAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({ name: DVISION_COOKIE_NAME, path: "/dvision" });
  revalidatePath("/dvision");
}

export async function fetchLatestDvisionSelection(): Promise<PersistedSelection | null> {
  const client = getEnigmaitConvexClient();
  if (!client) return null;

  try {
    const latest = await client.query(anyApi.dvision.getLatestSelection, {});
    if (!latest) return null;
    return {
      tierId: latest.tierId as TierId,
      tierName: String(latest.tierName),
      period: latest.period as BillingPeriod,
      months: Number(latest.months),
      baseTotal: Number(latest.baseTotal),
      discountPercent: Number(latest.discountPercent),
      finalTotal: Number(latest.finalTotal),
      note: typeof latest.note === "string" ? latest.note : undefined,
      selectedAt: Number(latest.selectedAt),
    };
  } catch {
    // Convex functions may not be deployed yet on a fresh setup — degrade gracefully.
    return null;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function confirmDvisionSelectionAction(input: {
  tierId: TierId;
  period: BillingPeriod;
  note?: string;
}): Promise<ConfirmSelectionResult> {
  const authed = await hasValidDvisionSession();
  if (!authed) {
    return {
      ok: false,
      error: "Sesija je istekla. Osvežite stranicu i unesite šifru ponovo.",
    };
  }

  const tier = getTierById(input.tierId);
  if (!tier) {
    return { ok: false, error: "Nepoznat paket." };
  }

  const period: BillingPeriod = input.period === "yearly" ? "yearly" : "launch";
  const calc = computePricing(tier, period);
  const cleanNote = input.note?.trim().slice(0, 600) || undefined;
  const periodLabel =
    period === "yearly"
      ? `Godišnje (${calc.months} ${meseci(calc.months)} · −${calc.discountPercent}%)`
      : `3 meseca (−${calc.discountPercent}%)`;

  const timestampStr = new Intl.DateTimeFormat("sr-RS", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Belgrade",
  }).format(new Date());

  // 1) Send email notification exclusively via Resend to office@enigmait.rs
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo = process.env.DVISION_NOTIFY_EMAIL?.trim() || "office@enigmait.rs";
  const resendFrom =
    process.env.RESEND_FROM_EMAIL?.trim() || "Enigma IT <onboarding@resend.dev>";

  let emailSent = false;
  let emailError: string | null = null;

  if (!resendKey) {
    emailError = "RESEND_API_KEY nije podešen u okruženju.";
  } else {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: resendFrom,
        to: [notifyTo],
        subject: `DVision ponuda — Klijent je izabrao paket ${tier.name} (${period === "yearly" ? "Godišnje" : "3 meseca"})`,
        text: [
          `Klijent je potvrdio izbor paketa na /dvision stranici.`,
          ``,
          `Paket: ${tier.name}`,
          `Period: ${periodLabel}`,
          `Vreme potvrde: ${timestampStr}`,
          ``,
          `Specifikacija cene:`,
          `- Brending: ${formatEu(calc.branding)} €`,
          `- Sajt: ${formatEu(calc.website)} €`,
          `- Marketing: ${formatEu(calc.marketingMonthly)} €/mes × ${calc.months} ${meseci(calc.months)} = ${formatEu(calc.marketingTotal)} €`,
          `- Osnovna cena: ${formatEu(calc.baseTotal)} €`,
          `- Popust (−${calc.discountPercent}%): −${formatEu(calc.savings)} €`,
          `- KONAČNA CENA: ${formatEu(calc.finalTotal)} € (bez PDV-a)`,
          cleanNote ? `\nNapomena klijenta:\n${cleanNote}` : "",
        ].join("\n"),
        html: `
          <div style="font-family:Inter,system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#111827;background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;">
            <div style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#0e7490;font-weight:700;">ENIGMA IT · DVISION PONUDA</div>
            <h1 style="margin:10px 0 4px;font-size:22px;color:#0f172a;">Potvrđen izbor: ${escapeHtml(tier.name)}</h1>
            <p style="margin:0 0 20px;color:#475569;font-size:14px;">${escapeHtml(periodLabel)} · ${escapeHtml(timestampStr)}</p>
            <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
              <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#475569;">Brending</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-weight:600;">${formatEu(calc.branding)} €</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#475569;">Sajt</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-weight:600;">${formatEu(calc.website)} €</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#475569;">Marketing (${formatEu(calc.marketingMonthly)} €/mes × ${calc.months} ${meseci(calc.months)})</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-weight:600;">${formatEu(calc.marketingTotal)} €</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Osnovna cena</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;text-align:right;text-decoration:line-through;color:#94a3b8;">${formatEu(calc.baseTotal)} €</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;color:#0e7490;font-weight:600;">Popust (−${calc.discountPercent}%)</td><td style="padding:8px 0;border-bottom:1px solid #f1f5f9;text-align:right;color:#0e7490;font-weight:600;">−${formatEu(calc.savings)} €</td></tr>
              <tr><td style="padding:12px 0 4px;font-size:16px;font-weight:700;color:#0f172a;">Konačna cena (bez PDV-a)</td><td style="padding:12px 0 4px;text-align:right;font-size:20px;font-weight:700;color:#0e7490;">${formatEu(calc.finalTotal)} €</td></tr>
            </table>
            ${
              cleanNote
                ? `<div style="margin-top:16px;padding:12px 14px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;font-size:13px;color:#334155;"><strong>Napomena klijenta:</strong><br/>${escapeHtml(cleanNote).replace(/\n/g, "<br/>")}</div>`
                : ""
            }
          </div>
        `,
      });
      if (error) {
        emailError = error.message;
      } else {
        emailSent = true;
      }
    } catch (err) {
      emailError = err instanceof Error ? err.message : "Greška pri slanju mejla.";
    }
  }

  // 2) Persist selection to Convex (enigmait / next-newt-341)
  let convexSaved = false;
  const client = getEnigmaitConvexClient();
  if (client) {
    try {
      await client.mutation(anyApi.dvision.recordSelection, {
        tierId: tier.id,
        tierName: tier.name,
        period,
        months: calc.months,
        brandingPrice: calc.branding,
        websitePrice: calc.website,
        marketingMonthly: calc.marketingMonthly,
        marketingTotal: calc.marketingTotal,
        baseTotal: calc.baseTotal,
        discountPercent: calc.discountPercent,
        finalTotal: calc.finalTotal,
        note: cleanNote,
        emailSent,
      });
      convexSaved = true;
    } catch (err) {
      console.error("Convex recordSelection failed:", err);
    }
  }

  if (!emailSent && !convexSaved) {
    return {
      ok: false,
      error:
        emailError ??
        "Nije uspelo čuvanje izbora ni slanje obaveštenja. Pokušajte ponovo.",
    };
  }

  revalidatePath("/dvision");

  return {
    ok: true,
    selection: {
      tierId: tier.id,
      tierName: tier.name,
      period,
      months: calc.months,
      baseTotal: calc.baseTotal,
      discountPercent: calc.discountPercent,
      finalTotal: calc.finalTotal,
      note: cleanNote,
      selectedAt: Date.now(),
    },
    emailSent,
    convexSaved,
    warning: !emailSent && emailError ? emailError : undefined,
  };
}
