import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import type { Dictionary } from "../_lib/dictionaries";
import { contactEmail, type Locale } from "../_lib/i18n";

type WithDict = { dict: Dictionary };
type WithLang = WithDict & { lang: Locale };

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden className={className}>
      <rect width="40" height="40" rx="9" fill="#65BBE9" />
      <rect x="10" y="11" width="16" height="4" rx="2" fill="#ffffff" />
      <rect x="12" y="18" width="16" height="4" rx="2" fill="#ffffff" />
      <rect x="14" y="25" width="16" height="4" rx="2" fill="#ffffff" />
    </svg>
  );
}

function Logo({ lang }: { lang: Locale }) {
  return (
    <Link href={`/${lang}`} className="group flex items-center gap-2.5">
      <LogoMark className="h-7 w-7 shrink-0 transition-transform group-hover:rotate-[-4deg]" />
      <span className="text-[15px] font-semibold tracking-[-0.012em]">Servant&nbsp;Leader</span>
    </Link>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function navItems(dict: Dictionary) {
  return [
    { href: "#about", label: dict.nav.about },
    { href: "#services", label: dict.nav.services },
    { href: "#product", label: dict.nav.product },
    { href: "#team", label: dict.nav.team },
    { href: "#company", label: dict.nav.company },
  ];
}

function LangSwitch({ dict }: WithDict) {
  return (
    <Link
      href={`/${dict.langSwitch.target}`}
      hrefLang={dict.langSwitch.target}
      lang={dict.langSwitch.target}
      className="text-[13px] text-[var(--muted)] transition-colors hover:text-foreground"
    >
      {dict.langSwitch.label}
    </Link>
  );
}

export function Header({ lang, dict }: WithLang) {
  const items = navItems(dict);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur">
      <div aria-hidden className="top-accent-bar h-[3px] w-full" />
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-6">
        <Logo lang={lang} />
        <nav aria-label={dict.nav.menu} className="hidden items-center gap-7 text-[13px] text-[var(--muted)] md:flex">
          {items.map((i) => (
            <a key={i.href} className="nav-link" href={i.href}>
              {i.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">
            <LangSwitch dict={dict} />
          </span>
          <a
            href="#contact"
            className="hidden h-9 items-center gap-1.5 rounded-md border border-[var(--foreground)] bg-[var(--foreground)] px-3.5 text-[13px] font-medium text-[var(--background)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            {dict.nav.contact}
            <Arrow className="h-3 w-3" />
          </a>
          <MobileMenu label={dict.nav.menu}>
            <nav
              aria-label={dict.nav.menu}
              className="absolute right-0 top-11 flex w-56 flex-col rounded-md border border-[var(--border)] bg-[var(--background)] p-2 text-[14px] shadow-lg"
            >
              {[...items, { href: "#contact", label: dict.nav.contact }].map((i) => (
                <a key={i.href} href={i.href} className="rounded px-3 py-2.5 hover:bg-[var(--surface)]">
                  {i.label}
                </a>
              ))}
              <div className="mt-1 border-t border-[var(--border)] px-3 pt-3 pb-1">
                <LangSwitch dict={dict} />
              </div>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Hero({ dict }: WithDict) {
  const [l1, l2, l3] = dict.hero.titleLines;
  return (
    <section className="relative border-b border-[var(--border)]">
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="mb-8 flex items-center gap-3 text-[12px] text-[var(--muted)] animate-fade-up">
              <span aria-hidden className="h-px w-8 bg-[var(--accent)]" />
              <span className="font-mono tracking-[0.1em]">{dict.hero.eyebrow}</span>
            </p>
            <h1
              className="text-[36px] font-semibold leading-[1.2] tracking-[-0.01em] sm:text-[52px] sm:leading-[1.14] md:text-[64px] animate-fade-up"
              style={{ animationDelay: "0.04s" }}
            >
              {l1}
              <br />
              <span className="accent-underline">{l2}</span>
              <br className="hidden sm:block" />
              {l3}
              <span className="text-[var(--accent)]">。</span>
            </h1>
          </div>
          <div className="flex flex-col gap-8 md:col-span-4 md:pt-3">
            <p className="max-w-md text-[15px] leading-[1.95] text-[var(--muted)] animate-fade-up" style={{ animationDelay: "0.08s" }}>
              {dict.hero.lead}
            </p>
            <div className="flex flex-col gap-2 animate-fade-up" style={{ animationDelay: "0.12s" }}>
              <a
                href="#contact"
                className="group inline-flex h-12 w-fit items-center gap-2 rounded-md bg-[var(--foreground)] px-5 text-[14px] font-medium text-[var(--background)] transition-opacity hover:opacity-90"
              >
                {dict.hero.primary}
                <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#services" className="inline-flex w-fit items-center gap-1.5 px-1 py-2 text-[13px] text-[var(--accent-ink)] hover:underline">
                {dict.hero.secondary}
                <Arrow className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ index, en, title, description }: { index: string; en: string; title: React.ReactNode; description?: string }) {
  return (
    <div className="grid gap-8 border-b border-[var(--border)] pb-10 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-5">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-2)]">
          <span aria-hidden className="h-px w-6 bg-[var(--accent)]" />
          <span>
            {index} — <span className="text-foreground">{en}</span>
          </span>
        </p>
        <h2 className="mt-4 text-[28px] font-semibold leading-tight tracking-tight sm:text-[34px] md:text-[38px]">{title}</h2>
      </div>
      {description && (
        <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
          <p className="max-w-xl text-[15px] leading-[1.95] text-[var(--muted)]">{description}</p>
        </div>
      )}
    </div>
  );
}

function TwoLine({ lines, accent = false }: { lines: [string, string]; accent?: boolean }) {
  return (
    <>
      {lines[0]}
      <br />
      {accent ? <span className="accent-underline">{lines[1]}</span> : lines[1]}
    </>
  );
}

export function About({ dict }: WithDict) {
  const a = dict.about;
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead index="01" en={a.en} title={<TwoLine lines={a.title} accent />} description={a.description} />
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-x-10">
          <blockquote className="relative md:col-span-5">
            <span aria-hidden className="absolute -left-1 -top-6 font-serif text-[88px] leading-none text-[var(--accent)] md:-top-8 md:text-[108px]">
              “
            </span>
            <p className="relative text-[22px] font-semibold leading-[1.55] tracking-tight md:text-[26px]" lang="en">
              {a.quote[0]}
              <br />
              {a.quote[1]}
            </p>
            <footer className="mt-5 flex items-center gap-3 text-[13px] text-[var(--muted)]">
              <span aria-hidden className="h-px w-6 bg-[var(--accent)]" />
              {a.quoteFooter}
            </footer>
          </blockquote>
          <ol className="md:col-span-7">
            {a.principles.map((p, i) => (
              <li
                key={p.label}
                className={`grid grid-cols-[48px_1fr] items-start gap-6 py-6 ${i !== a.principles.length - 1 ? "border-b border-[var(--border)]" : ""}`}
              >
                <span className="font-mono text-[12px] tracking-[0.08em] text-[var(--subtle)]">0{i + 1}</span>
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[18px] font-semibold tracking-tight">{p.title}</span>
                    {p.title !== p.label.replace(".", "") && (
                      <span className="font-mono text-[12px] font-medium text-[var(--accent-2)]" lang="en">
                        {p.label}
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] leading-[1.95] text-[var(--muted)]">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Services({ dict }: WithDict) {
  const s = dict.services;
  return (
    <section id="services" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead index="02" en={s.en} title={<TwoLine lines={s.title} />} description={s.description} />
        <ul className="mt-4">
          {s.items.map((item, i) => (
            <li key={item.en} className="row-rail grid grid-cols-1 gap-y-6 border-b border-[var(--border)] py-10 md:grid-cols-12 md:gap-x-10">
              <div className="md:col-span-4">
                <p className="font-mono text-[44px] leading-none tracking-[-0.02em] text-[var(--accent-2)] md:text-[52px]">0{i + 1}</p>
                <p className="mt-3 font-mono text-[12px] tracking-[0.04em] text-[var(--accent-2)]" lang="en">
                  {item.en}
                </p>
                <h3 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight md:text-[24px]">{item.title}</h3>
              </div>
              <p className="text-[15px] leading-[1.95] text-[var(--muted)] md:col-span-5">{item.body}</p>
              <ul className="flex flex-wrap gap-1.5 self-start md:col-span-3 md:justify-end">
                {item.scope.map((sc) => (
                  <li key={sc} className="rounded-full border border-[var(--border-blue)] bg-[var(--background)] px-3 py-1 text-[12px] text-[var(--accent-ink)]">
                    {sc}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Product({ dict }: WithDict) {
  const p = dict.product;
  return (
    <section id="product" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead index="03" en={p.en} title={<TwoLine lines={p.title} accent />} description={p.description} />
        <div className="mt-12 rounded-lg border border-[var(--border-blue)] bg-[var(--surface-blue)] p-8 md:p-12">
          <p className="inline-flex items-center rounded-sm border border-[var(--border-blue)] bg-[var(--surface-blue-strong)] px-2 py-0.5 text-[11px] tracking-wide text-[var(--accent-ink)]">
            {p.category}
          </p>
          <h3 className="mt-4 text-[26px] font-semibold tracking-tight md:text-[32px]">{p.name}</h3>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.95] text-[var(--muted)]">{p.body}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2 rounded-full bg-[var(--background)] px-4 py-1.5 text-[13px]">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Team({ dict }: WithDict) {
  const t = dict.team;
  return (
    <section id="team" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead index="04" en={t.en} title={<TwoLine lines={t.title} />} description={t.description} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {t.members.map((m) => (
            <li key={m.name} className="flex flex-col gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] p-6">
              <span aria-hidden className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-blue-strong)] font-mono text-[15px] font-semibold text-[var(--accent-ink)]">
                {m.name.trim().charAt(0)}
              </span>
              <span className="text-[20px] font-semibold tracking-tight">{m.name}</span>
              <span className="text-[13px] text-[var(--muted)]">{m.reading}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Company({ dict }: WithDict) {
  const c = dict.company;
  return (
    <section id="company" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead index="05" en={c.en} title={c.title} />
        <dl className="mt-4 border-b border-[var(--border)]">
          {c.rows.map((r) => (
            <div key={r.k} className="grid grid-cols-1 gap-y-1 border-t border-[var(--border)] py-5 md:grid-cols-12 md:gap-x-10 md:py-6">
              <dt className="text-[13px] tracking-[0.06em] text-[var(--subtle)] md:col-span-3">{r.k}</dt>
              <dd className="text-[15px] leading-[1.85] md:col-span-9">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Contact({ dict }: WithDict) {
  const c = dict.contact;
  return (
    <section id="contact" className="scroll-mt-20 border-t border-[var(--border)] bg-[#0b1116] text-[#eef2f7]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-24 sm:py-28 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a8dcf3]">06 — {c.en}</p>
          <h2 className="mt-5 text-[30px] font-semibold leading-[1.25] tracking-tight sm:text-[42px] md:text-[48px]">
            <TwoLine lines={c.title} />
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.95] text-[#c3cad4]">{c.body}</p>
          <div className="mt-8">
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#65bbe9] px-6 text-[14px] font-medium text-[#0b1116] transition-opacity hover:opacity-90"
              >
                {c.emailButton}
                <Arrow className="h-3.5 w-3.5" />
              </a>
            ) : (
              <p className="text-[14px] text-[#c3cad4]">{c.pending}</p>
            )}
          </div>
        </div>
        {contactEmail && (
          <dl className="self-end rounded-md border border-[#2a3142] p-5 text-[13px] md:col-span-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8dcf3]">{c.emailLabel}</dt>
            <dd className="mt-2 font-mono">{contactEmail}</dd>
          </dl>
        )}
      </div>
    </section>
  );
}

export function Footer({ lang, dict }: WithLang) {
  return (
    <footer className="border-t border-[var(--border)]">
      <div aria-hidden className="top-accent-bar h-[2px] w-full" />
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-12 md:gap-10">
        <div className="flex flex-col gap-5 md:col-span-6">
          <Logo lang={lang} />
          <p className="max-w-sm text-[13px] leading-[1.85] text-[var(--muted)]">{dict.footer.tagline}</p>
        </div>
        <nav aria-label={dict.footer.sitemap} className="flex flex-col gap-3 md:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">{dict.footer.sitemap}</p>
          <ul className="grid grid-cols-2 gap-2 text-[13px] text-[var(--muted)]">
            {[...navItems(dict), { href: "#contact", label: dict.nav.contact }].map((i) => (
              <li key={i.href}>
                <a href={i.href} className="transition-colors hover:text-foreground">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 md:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">Language</p>
          <ul className="flex flex-col gap-2 text-[13px] text-[var(--muted)]">
            <li>
              <Link href="/ja" hrefLang="ja" lang="ja" aria-current={lang === "ja" ? "page" : undefined} className="transition-colors hover:text-foreground">
                日本語
              </Link>
            </li>
            <li>
              <Link href="/en" hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined} className="transition-colors hover:text-foreground">
                English
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-6 text-[12px] text-[var(--subtle)]">
          <span>
            © {new Date().getFullYear()} {dict.footer.copyrightName}. {dict.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
