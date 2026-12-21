import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import type { Dictionary } from "../_lib/dictionaries";
import { contactEmail, type Locale } from "../_lib/i18n";

type WithDict = { dict: Dictionary };
type WithLang = WithDict & { lang: Locale };

/*
 * 色・文字・角丸はすべてデザインシステムのトークン(globals.css)から取る。
 * 深い赤(emphasis)はページの顔であるヒーローのボタン 1 か所だけで使う。
 */

const container = "mx-auto w-full max-w-[1200px] px-6 md:px-8";
const sectionPad = "py-16 md:py-24";

// ロゴは未定。決まるまでは本文書体の 700・深い青で社名を組む(デザインシステムの指定)
function Logo({ lang, onInverse = false }: { lang: Locale; onInverse?: boolean }) {
  return (
    <Link
      href={`/${lang}`}
      className={`sl-nav-link t-heading ${onInverse ? "!text-on-inverse" : "!text-text"}`}
      lang="en"
    >
      Servant Leader
    </Link>
  );
}

function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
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
      className="sl-nav-link t-label"
    >
      {dict.langSwitch.label}
    </Link>
  );
}

export function Header({ lang, dict }: WithLang) {
  const items = navItems(dict);
  return (
    // 半透明やぼかしは使わない(デザインシステム: 色はべた塗り)
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg">
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <Logo lang={lang} />
        <nav aria-label={dict.nav.menu} className="hidden items-center gap-7 md:flex">
          {items.map((i) => (
            <a key={i.href} className="sl-nav-link t-label" href={i.href}>
              {i.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <span className="hidden sm:inline">
            <LangSwitch dict={dict} />
          </span>
          <a href="#contact" className="sl-btn sl-btn--primary hidden sm:inline-flex">
            {dict.nav.contact}
          </a>
          <MobileMenu label={dict.nav.menu}>
            <nav aria-label={dict.nav.menu} className="sl-card absolute right-0 top-11 flex w-60 flex-col gap-0.5 !p-2">
              {[...items, { href: "#contact", label: dict.nav.contact }].map((i) => (
                <a key={i.href} href={i.href} className="sl-row !h-10 !text-[14px]">
                  {i.label}
                </a>
              ))}
              <div className="mt-1 border-t border-border px-3 pt-3 pb-1">
                <LangSwitch dict={dict} />
              </div>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

/** 「下から支える」を表す、梁を下から支える 3 本の柱。3 人の創業者と、その上に乗るお客様の事業 */
function SupportIllustration() {
  const pillar = { fill: "var(--illust-fill)" };
  return (
    <svg viewBox="0 0 480 400" className="h-auto w-full" role="presentation" aria-hidden>
      <rect width="480" height="400" rx="12" style={{ fill: "var(--accent-subtle)" }} />
      <rect x="56" y="100" width="368" height="24" rx="4" style={{ fill: "var(--accent)" }} />
      <path d="M80 400V172a48 48 0 0 1 96 0v228Z" style={pillar} />
      <path d="M192 400V172a48 48 0 0 1 96 0v228Z" style={{ fill: "var(--accent)" }} />
      <path d="M304 400V172a48 48 0 0 1 96 0v228Z" style={pillar} />
    </svg>
  );
}

export function Hero({ dict }: WithDict) {
  const h = dict.hero;
  const [l1, l2, l3] = h.titleLines;
  return (
    <section className="border-b border-border">
      <div className={`${container} grid items-center gap-12 pt-14 pb-16 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-24`}>
        <div className="flex flex-col gap-6 md:col-span-7">
          <p className="t-overline text-text-muted animate-fade-up">{h.overline}</p>
          <h1 className="t-display animate-fade-up" style={{ animationDelay: "0.04s" }}>
            {l1}
            <br />
            {l2}
            <br />
            {l3}
          </h1>
          <p className="t-body-lg max-w-xl text-text-muted animate-fade-up" style={{ animationDelay: "0.08s" }}>
            {h.lead}
          </p>
          <div className="mt-2 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.12s" }}>
            {/* このページで唯一の深い赤 */}
            <a href="#contact" className="sl-btn sl-btn--emphasis sl-btn--lg">
              {h.primary}
              <Arrow />
            </a>
            <a href="#services" className="sl-btn sl-btn--secondary sl-btn--lg">
              {h.secondary}
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[420px] md:col-span-5 md:max-w-none animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <SupportIllustration />
        </div>
      </div>
    </section>
  );
}

function SectionHead({ overline, title, description }: { overline: string; title: React.ReactNode; description?: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:gap-8">
      <div className="flex flex-col gap-3 md:col-span-6">
        <p className="t-overline text-text-muted" lang="en">
          {overline}
        </p>
        <h2 className="t-title-lg">{title}</h2>
      </div>
      {description && (
        <p className="t-body-lg max-w-xl self-end text-text-muted md:col-span-6 md:col-start-7">{description}</p>
      )}
    </div>
  );
}

function TwoLine({ lines }: { lines: [string, string] }) {
  return (
    <>
      {lines[0]}
      <br />
      {lines[1]}
    </>
  );
}

const num = (i: number) => String(i + 1).padStart(2, "0");

export function About({ dict }: WithDict) {
  const a = dict.about;
  return (
    <section id="about" className="scroll-mt-16">
      <div className={`${container} ${sectionPad}`}>
        <SectionHead overline={dict.sections.about} title={<TwoLine lines={a.title} />} description={a.description} />
        <blockquote className="mt-12 border-l-[3px] border-accent pl-6">
          <p className="t-title md:text-[24px] md:leading-[32px]" lang="en">
            {a.quote[0]} {a.quote[1]}
          </p>
          <footer className="t-caption mt-2 text-text-muted">{a.quoteFooter}</footer>
        </blockquote>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.principles.map((p, i) => (
            <li key={p.label} className="sl-card flex flex-col gap-3 !p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="t-mono text-text-muted">{num(i)}</span>
                {p.title !== p.label.replace(".", "") && (
                  <span className="t-caption text-text-muted" lang="en">
                    {p.label}
                  </span>
                )}
              </div>
              <h3 className="t-title">{p.title}</h3>
              <p className="t-body text-text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Services({ dict }: WithDict) {
  const s = dict.services;
  return (
    <section id="services" className="scroll-mt-16 border-t border-border bg-bg-subtle">
      <div className={`${container} ${sectionPad}`}>
        <SectionHead overline={dict.sections.services} title={<TwoLine lines={s.title} />} description={s.description} />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {s.items.map((item, i) => (
            <li key={item.title} className="sl-card flex flex-col gap-4 !p-6 md:!p-8">
              <span className="t-mono text-text-muted">{num(i)}</span>
              <h3 className="t-title">{item.title}</h3>
              <p className="t-body flex-1 text-text-muted">{item.body}</p>
              <ul className="flex flex-wrap gap-1.5 pt-2">
                {item.scope.map((sc) => (
                  <li key={sc} className="sl-tag sl-tag--accent">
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

/** 人材管理システムの画面を、デザインシステムの部品で簡略化して描いたもの */
function ProductMock({ mock }: { mock: Dictionary["product"]["mock"] }) {
  return (
    <div aria-hidden className="flex overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg">
      <div className="hidden w-[132px] shrink-0 flex-col gap-1 bg-inverse p-3 sm:flex">
        <div className="mb-3 flex gap-1 px-1 pt-1">
          <span className="h-2 w-2 rounded-full bg-inverse-border" />
          <span className="h-2 w-2 rounded-full bg-inverse-border" />
          <span className="h-2 w-2 rounded-full bg-inverse-border" />
        </div>
        {mock.nav.map((n, i) => (
          <div
            key={n}
            className={`t-caption rounded-[var(--radius-sm)] px-2.5 py-2 ${
              i === 1 ? "bg-bg font-bold text-text" : "text-on-inverse-muted"
            }`}
          >
            {n}
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <span className="t-heading">{mock.heading}</span>
          <span className="sl-btn sl-btn--primary !h-7 !px-3 !text-[12px]">+</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {mock.rows.map((r, i) => (
            <div key={r.name} className="sl-card flex flex-col gap-2 !p-3">
              <span className="t-caption text-text-muted">{r.name}</span>
              <span className={`h-2 rounded-full ${i === 0 ? "bg-accent" : "bg-bg-selected"}`} style={{ width: `${[72, 52, 36][i]}%` }} />
            </div>
          ))}
        </div>
        <div className="sl-card flex flex-col !p-1">
          {mock.rows.map((r, i) => (
            <div key={r.name} className={`flex items-center gap-3 px-3 py-2.5 ${i ? "border-t border-border" : ""}`}>
              <span className="h-6 w-6 shrink-0 rounded-full bg-accent-subtle" />
              <span className="t-label flex-1">{r.name}</span>
              <span className="sl-tag sl-tag--outline">{r.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Product({ dict }: WithDict) {
  const p = dict.product;
  return (
    <section id="product" className="scroll-mt-16 border-t border-border">
      <div className={`${container} ${sectionPad}`}>
        <SectionHead overline={dict.sections.product} title={<TwoLine lines={p.title} />} description={p.description} />
        <div className="sl-card mt-12 grid items-center gap-10 !p-6 md:grid-cols-12 md:gap-8 md:!p-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <span className="sl-tag sl-tag--accent w-fit">{p.tag}</span>
            <h3 className="t-title-lg">{p.name}</h3>
            <p className="t-body-lg text-text-muted">{p.body}</p>
            <ul className="mt-2 flex flex-col gap-2">
              {p.points.map((pt) => (
                <li key={pt} className="t-body flex items-center gap-3">
                  <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-accent" fill="none" aria-hidden>
                    <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-7">
            <ProductMock mock={p.mock} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Team({ dict, lang }: WithLang) {
  const t = dict.team;
  return (
    <section id="team" className="scroll-mt-16 border-t border-border bg-bg-subtle">
      <div className={`${container} ${sectionPad}`}>
        <SectionHead overline={dict.sections.team} title={<TwoLine lines={t.title} />} description={t.description} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {t.members.map((m) => (
            <li key={m.name} className="sl-card flex items-center gap-4 !p-6">
              <span
                aria-hidden
                className="t-title flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent"
              >
                {m.name.charAt(0)}
              </span>
              <span className="flex flex-col">
                <span className="t-title">{m.name}</span>
                <span className="t-caption text-text-muted" lang={lang === "ja" ? "en" : "ja"}>
                  {m.reading}
                </span>
              </span>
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
    <section id="company" className="scroll-mt-16 border-t border-border">
      <div className={`${container} ${sectionPad}`}>
        <SectionHead overline={dict.sections.company} title={c.title} />
        <dl className="sl-card mt-12 !p-0">
          {c.rows.map((r, i) => (
            <div
              key={r.k}
              className={`grid grid-cols-1 gap-y-1 px-6 py-4 md:grid-cols-12 md:gap-x-8 md:px-8 md:py-5 ${i ? "border-t border-border" : ""}`}
            >
              <dt className="t-label text-text-muted md:col-span-3 md:pt-[3px]">{r.k}</dt>
              <dd className="t-body md:col-span-9">{r.v}</dd>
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
    // 深い青の大きな面(デザインシステム: 大きな面に使ってよいのは地・面・深い青)
    <section id="contact" className="scroll-mt-16 bg-inverse text-on-inverse">
      <div className={`${container} ${sectionPad} grid gap-10 md:grid-cols-12 md:gap-8`}>
        <div className="flex flex-col gap-4 md:col-span-7">
          <p className="t-overline text-on-inverse-muted" lang="en">
            {dict.sections.contact}
          </p>
          <h2 className="t-title-lg md:text-[40px] md:leading-[52px]">
            <TwoLine lines={c.title} />
          </h2>
          <p className="t-body-lg max-w-xl text-on-inverse-muted">{c.body}</p>
        </div>
        <div className="flex flex-col justify-end gap-4 md:col-span-5">
          {contactEmail ? (
            <>
              <a href={`mailto:${contactEmail}`} className="sl-btn sl-btn--on-inverse sl-btn--lg w-full sm:w-fit">
                {c.emailButton}
                <Arrow />
              </a>
              <dl className="flex items-baseline gap-3">
                <dt className="t-caption text-on-inverse-muted">{c.emailLabel}</dt>
                <dd className="t-mono !text-[14px] !leading-[24px]">{contactEmail}</dd>
              </dl>
            </>
          ) : (
            <p className="t-body text-on-inverse-muted">{c.pending}</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer({ lang, dict }: WithLang) {
  return (
    <footer className="border-t border-border bg-bg">
      <div className={`${container} grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-16`}>
        <div className="flex flex-col gap-3 md:col-span-6">
          <Logo lang={lang} />
          <p className="t-body max-w-sm text-text-muted">{dict.footer.tagline}</p>
        </div>
        <nav aria-label={dict.footer.sitemap} className="flex flex-col gap-3 md:col-span-4">
          <p className="t-label text-text">{dict.footer.sitemap}</p>
          <ul className="grid grid-cols-2 gap-2">
            {[...navItems(dict), { href: "#contact", label: dict.nav.contact }].map((i) => (
              <li key={i.href}>
                <a href={i.href} className="sl-nav-link t-label">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 md:col-span-2">
          <p className="t-label text-text">Language</p>
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/ja" hrefLang="ja" lang="ja" aria-current={lang === "ja" ? "page" : undefined} className="sl-nav-link t-label">
                日本語
              </Link>
            </li>
            <li>
              <Link href="/en" hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined} className="sl-nav-link t-label">
                English
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className={`${container} t-caption py-6 text-text-muted`}>
          © {new Date().getFullYear()} {dict.footer.copyrightName}. {dict.footer.rights}
        </div>
      </div>
    </footer>
  );
}
