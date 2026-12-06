import { privacyPolicy } from "@/constants/privacy-policy";

export default function PrivacyPolicy() {
  return (
    <div className="theme-section transition-theme text-theme-primary">
      <section className="site-gutter relative py-24">
        <div className="pointer-events-none absolute inset-x-0 -top-32 h-[420px] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.2),rgba(168,85,247,0.12)_55%,rgba(15,23,42,0)_85%)] blur-[160px]" aria-hidden />
        <div className="site-container relative flex flex-col gap-12">
          <header className="space-y-6">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.6em] text-cyan-300">
              Politika privatnosti
            </span>
            <h1 className="font-aeonik text-4xl font-medium leading-tight md:text-5xl">
              Kako Enigma IT štiti vaše podatke dok isporučuje rezultate
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-theme-muted">
              Ova Politika privatnosti objašnjava koje podatke prikupljamo, zašto ih prikupljamo i kako štitimo pojedince i timove koji nam poveravaju projekte. Važi za naš sajt, klijentske angažmane i povezanu komunikaciju.
            </p>
            <div className="rounded-3xl border border-theme theme-card px-5 py-4 text-sm text-theme-muted transition-theme">
              <span className="font-semibold text-theme-primary">Poslednje ažuriranje:</span> 7. oktobar 2025.
            </div>
          </header>

          <div className="grid gap-6">
            {privacyPolicy.map((section) => (
              <article
                key={section.title}
                className="group relative overflow-hidden rounded-3xl border border-theme theme-card p-6 transition-theme transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-theme"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: "linear-gradient(135deg, rgba(56,189,248,0.18), rgba(168,85,247,0.14))",
                    mixBlendMode: "screen",
                  }}
                />
                <div className="relative space-y-3">
                  <h2 className="text-lg font-semibold text-theme-primary">{section.title}</h2>
                  <p className="text-sm leading-relaxed text-theme-muted">{section.body}</p>
                </div>
              </article>
            ))}
          </div>

          <footer className="site-gutter rounded-3xl border border-theme theme-card py-5 text-sm text-theme-muted transition-theme">
            <p>
              Treba vam više detalja ili želite da ostvarite svoja prava nad podacima? Pišite na{" "}
              <a
                href="mailto:office@enigmait.rs"
                className="font-medium text-theme-primary transition-theme hover:text-cyan-300"
              >
                office@enigmait.rs
              </a>{" "}
              ili pozovite{" "}
              <a
                href="tel:+442045771943"
                className="font-medium text-theme-primary transition-theme hover:text-cyan-300"
              >
                +44 20 4577 1943
              </a>. We&apos;ll respond as quickly as possible.
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}

