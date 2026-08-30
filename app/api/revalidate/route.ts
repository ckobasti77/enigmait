import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export const runtime = "nodejs";

export async function POST(request: Request) {
  // 1. Provera postojanja konfiguracije u okruženju (§9)
  const expectedSecret = process.env.NOVOSTI_REVALIDATE_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { error: "Server configuration missing" },
      { status: 500 }
    );
  }

  // 2. Čitanje tajne isključivo iz zaglavlja (nikada iz URL/searchParams)
  const secretHeader = request.headers.get("x-revalidate-secret");
  if (!secretHeader) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 3. Poređenje u KONSTANTNOM VREMENU (timingSafeEqual)
  // Prvo se porede dužine bafera, pa tek onda bajtovi kako bi se sprečili timing napadi.
  const expectedBuf = Buffer.from(expectedSecret, "utf8");
  const providedBuf = Buffer.from(secretHeader, "utf8");

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 4. Parsiranje i validacija JSON tela
  let body: { path?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  // 5. Striktna validacija putanje (dozvoljene samo /novosti rute)
  const path = body?.path;
  if (
    typeof path !== "string" ||
    (!path.startsWith("/novosti/") && path !== "/novosti") ||
    path.includes("..")
  ) {
    return NextResponse.json(
      { error: "Invalid path" },
      { status: 400 }
    );
  }

  // 6. Izvršavanje revalidacije
  try {
    revalidatePath(path);

    // Ako je promenjen konkretan post, osvežava se i sama lista novosti
    if (path !== "/novosti") {
      revalidatePath("/novosti");
    }

    return NextResponse.json(
      {
        revalidated: true,
        path,
        now: Date.now(),
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Revalidation failed" },
      { status: 500 }
    );
  }
}
