import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import type { Dictionary } from "../_lib/dictionaries";
import { contactEmail, type Locale } from "../_lib/i18n";

type WithDict = { dict: Dictionary };
type WithLang = WithDict & { lang: Locale };

/*
 * 案E: 大きな文字と大きな面。枠線つきのカードは使わず、白と薄い灰の面、深い青の面で区切る。
 * 色・文字・角丸はデザインシステムのトークン(globals.css)から取る。
 * 深い赤は「1 か所の大きな色」ではなく、短い線・番号・ヒーローの中央の柱など小さな印として使う。
 */

const container = "mx-auto w-full max-w-[1200px] px-6 md:px-8";
const sectionPad = "py-24 md:py-40";

// ロゴは未定。決まるまでは本文書体の 700・深い青で社名を組む(デザインシステムの指定)
function Logo({ lang }: { lang: Locale }) {
  return (
    <Link href={`/${lang}`} className="sl-nav-link text-[15px] leading-[22px] font-bold !text-text" lang="en">
      Servant Leader
    </Link>
  );
}

const Chevron = () => <span aria-hidden>›</span>;

function navItems(dict: Dictionary) {
  return [
    { href: "#about", label: dict.nav.about },
    { href: "#services", label: dict.nav.services },
    { href: "#product", label: dict.nav.product },
    { href: "#team", label: dict.nav.team },
    { href: "#company", label: dict.nav.company },
  ];
}

function LangSwitch({ dict, className = "t-caption font-medium" }: WithDict & { className?: string }) {
  return (
    <Link
      href={`/${dict.langSwitch.target}`}
      hrefLang={dict.langSwitch.target}
      lang={dict.langSwitch.target}
      className={`sl-nav-link ${className}`}
    >
      {dict.langSwitch.label}
    </Link>
  );
}

/** 小見出し: 赤い文字の短いラベル */
function Overline({ children, className = "text-emphasis" }: { children: React.ReactNode; className?: string }) {
  return <p className={`t-overline ${className}`}>{children}</p>;
}

export function Header({ lang, dict }: WithLang) {
  const items = navItems(dict);
  return (
    // 半透明やぼかしは使わない(デザインシステム: 色はべた塗り)
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg">
      <div className={`${container} flex h-[52px] items-center justify-between gap-6`}>
        <Logo lang={lang} />
        <nav aria-label={dict.nav.menu} className="hidden items-center gap-8 md:flex">
          {items.map((i) => (
            <a key={i.href} className="sl-nav-link t-caption font-medium" href={i.href}>
              {i.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <span className="hidden sm:inline">
            <LangSwitch dict={dict} />
          </span>
          <a href="#contact" className="sl-btn sl-btn--primary sl-btn--pill hidden !h-8 !text-[12px] sm:inline-flex">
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
                <LangSwitch dict={dict} className="t-label" />
              </div>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

/**
 * ヒーロー: 読み込むと、3 本の柱が下から伸びて、梁と見出しを持ち上げる。
 * 持ち上がったあと、中央の柱だけが深い赤に変わる(3 人の創業者と、その上に乗るお客様の事業)。
 * 動きを減らす設定では、最初から完成した状態を見せる(globals.css)。
 */
export function Hero({ dict }: WithDict) {
  const h = dict.hero;
  return (
    <section
      aria-labelledby="hero-title"
      className="hero flex min-h-[620px] flex-col justify-end overflow-hidden bg-bg-subtle md:min-h-[820px] lg:min-h-[900px]"
    >
      <div className={`${container} pt-16`}>
        <div className="hero-lift">
          <div className="flex flex-col items-center gap-6 pb-8 text-center md:pb-10">
            <span aria-hidden className="block h-[3px] w-6 rounded-[2px] bg-emphasis" />
            <p className="t-overline -mt-3 text-text-muted">{h.overline}</p>
            <h1 id="hero-title" className="t-hero">
              {h.titleLines[0]}
              <br />
              {h.titleLines[1]}
            </h1>
            <p className="t-lead text-text-muted">{h.lead}</p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <a href="#contact" className="sl-btn sl-btn--emphasis sl-btn--pill sl-btn--lg">
                {h.primary}
              </a>
              <a href="#services" className="sl-text-link text-[15px] leading-6">
                {h.secondary} <Chevron />
              </a>
            </div>
          </div>
          <div aria-hidden className="h-5 rounded-[var(--radius-sm)] bg-pillar md:h-7" />
        </div>
        <div aria-hidden className="flex justify-between px-[10%]" style={{ height: "var(--pillar-h)" }}>
          <div className="hero-pillar w-[21%]" />
          <div className="hero-pillar hero-pillar--red w-[21%]" />
          <div className="hero-pillar w-[21%]" />
        </div>
      </div>
    </section>
  );
}

export function About({ dict }: WithDict) {
  const a = dict.about;
  return (
    <section id="about" className="scroll-mt-[52px] bg-bg">
      <div className={`${container} ${sectionPad} flex flex-col items-center gap-8 text-center`}>
        <Overline>{a.overline}</Overline>
        <p className="t-statement" lang="en">
          {a.statement[0]}
          <br />
          {a.statement[1]}
        </p>
        <p className="t-lead max-w-[640px] text-text-muted md:!leading-[34px]">
          {a.lead[0]}
          <br className="hidden md:inline" />
          {a.lead[1]}
        </p>
      </div>
      <div className={`${container} pb-24 md:pb-40`}>
        <ol className="grid gap-x-8 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {a.principles.map((p, i) => (
            <li key={p.label} className="flex flex-col gap-3 pt-8 pb-4 sm:pb-8 lg:pb-0">
              <span className="t-mono !text-[13px] !leading-[18px] text-emphasis" lang="en">
                {String(i + 1).padStart(2, "0")} — {p.label}
              </span>
              <h3 className="text-[26px] leading-9 md:text-[32px] md:leading-[44px]">{p.title}</h3>
              <p className="text-[15px] leading-[27px] text-text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 人材管理システムの画面を、デザインシステムの色で簡略化して描いたもの */
function ProductMock({ mock }: { mock: Dictionary["product"]["mock"] }) {
  return (
    <div
      aria-hidden
      className="mt-10 flex h-[300px] w-full max-w-[960px] overflow-hidden rounded-t-[var(--radius-lg)] bg-surface text-left text-text md:mt-14 md:h-[420px]"
    >
      <div className="hidden w-[200px] shrink-0 flex-col gap-1 bg-bg-subtle px-4 py-5 sm:flex">
        <div className="flex gap-1.5 px-2 pb-5">
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          ))}
        </div>
        {mock.nav.map((n, i) => (
          <div
            key={n}
            className={`rounded-[var(--radius-md)] px-3 py-2.5 text-[14px] leading-5 ${
              i === 1 ? "bg-surface font-bold text-text" : "text-text-muted"
            }`}
          >
            {n}
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4 px-5 py-6 md:gap-5 md:px-8 md:py-7">
        <div className="flex items-center justify-between">
          <span className="text-[18px] leading-7 font-bold md:text-[22px] md:leading-[30px]">{mock.heading}</span>
          <span className="inline-flex h-8 items-center rounded-full bg-accent px-3.5 text-[13px] leading-[18px] font-bold text-on-accent">
            {mock.add}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {mock.stats.map((s) => (
            <div key={s.name} className="flex flex-col gap-2 rounded-[var(--radius-lg)] bg-bg-subtle p-3 md:gap-2.5 md:p-4">
              <span className="truncate text-[12px] leading-4 text-text-muted md:text-[13px] md:leading-[18px]">{s.name}</span>
              <span className="text-[22px] leading-7 font-bold md:text-[28px] md:leading-8">
                {s.count}
                <span className="text-[13px] md:text-[14px]">{mock.unit}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          {mock.people.map((p, i) => (
            <div key={p.name} className={`flex items-center gap-3.5 py-3 ${i < mock.people.length - 1 ? "border-b border-border" : ""}`}>
              <span className="h-8 w-8 shrink-0 rounded-full bg-border-strong" />
              <span className="flex-1 truncate text-[14px] font-medium">{p.name}</span>
              <span className="text-[13px] text-text-muted">{p.dept}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** システム・アプリ開発: パソコン・タブレット・スマホ */
function DevicesShape() {
  return (
    <div aria-hidden className="mt-auto flex h-[120px] items-end gap-3 pt-10">
      <span className="h-[72px] w-14 rounded-[var(--radius-md)] bg-pillar" />
      <span className="box-border h-28 w-40 rounded-[var(--radius-md)] border-[6px] border-pillar bg-surface" />
      <span className="box-border h-[72px] w-10 rounded-[var(--radius-md)] border-[5px] border-pillar bg-surface" />
    </div>
  );
}

/** ITコンサルティング: 段々に伸びる柱。最後の 1 本が赤 */
function GrowthShape() {
  return (
    <div aria-hidden className="mt-auto flex h-[120px] items-end gap-3 pt-10">
      <span className="h-12 w-9 rounded-t-full bg-pillar" />
      <span className="h-[84px] w-9 rounded-t-full bg-pillar" />
      <span className="h-[120px] w-9 rounded-t-full bg-emphasis" />
    </div>
  );
}

export function Services({ dict }: WithDict) {
  const p = dict.product;
  const s = dict.services;
  const shapes = [<DevicesShape key="d" />, <GrowthShape key="g" />];
  return (
    <section id="services" aria-label={dict.nav.services} className="scroll-mt-[52px] bg-bg">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-3 pb-3 md:gap-4 md:px-4 md:pb-4">
        {/* 自社プロダクト: 画面幅いっぱいの深い青の面に、画面を大きく載せる */}
        <div
          id="product"
          className="flex scroll-mt-[64px] flex-col items-center gap-5 overflow-hidden rounded-[var(--radius-lg)] bg-inverse px-6 pt-16 text-center text-on-inverse md:px-8 md:pt-24"
        >
          <Overline className="text-on-inverse-muted">{p.label}</Overline>
          <h2 className="t-section">{p.name}</h2>
          <p className="t-lead text-on-inverse-muted">{p.tagline}</p>
          <a href="#contact" className="sl-btn sl-btn--on-inverse sl-btn--pill mt-1 !h-10 !px-5 !text-[14px]">
            {p.cta}
          </a>
          <ProductMock mock={p.mock} />
        </div>

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {s.items.map((item, i) => (
            <div
              key={item.num}
              className="flex min-h-[440px] flex-col items-center gap-5 rounded-[var(--radius-lg)] bg-bg-subtle px-6 py-16 text-center md:min-h-[520px] md:px-12 md:py-[88px]"
            >
              <Overline>{item.num}</Overline>
              <h2 className="t-tile">{item.title}</h2>
              <p className="max-w-[420px] text-[16px] leading-7 text-text-muted md:text-[17px] md:leading-[30px]">{item.body}</p>
              <a href="#contact" className="sl-text-link mt-1 text-[14px] leading-6">
                {s.cta} <Chevron />
              </a>
              {shapes[i]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team({ dict, lang }: WithLang) {
  const t = dict.team;
  return (
    <section id="team" className="scroll-mt-[52px] bg-bg">
      <div className={`${container} ${sectionPad} flex flex-col items-center gap-6 text-center`}>
        <Overline>{t.overline}</Overline>
        <h2 className="t-section">{t.title}</h2>
        <p className="t-lead text-text-muted">{t.description}</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-10 sm:gap-x-12 md:mt-14 md:gap-x-24">
          {t.members.map((m) => (
            <li key={m.name} className="flex flex-col items-center">
              <span
                aria-hidden
                className="flex h-24 w-24 items-center justify-center rounded-full bg-bg-subtle text-[36px] leading-[44px] font-bold md:h-40 md:w-40 md:text-[56px] md:leading-[64px]"
              >
                {m.initial}
              </span>
              <span className="mt-4 text-[16px] leading-6 font-bold whitespace-nowrap md:text-[20px] md:leading-7">{m.name}</span>
              <span className="t-label !font-normal text-text-muted" lang={lang === "ja" ? "en" : "ja"}>
                {m.reading}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact({ dict }: WithDict) {
  const c = dict.contact;
  return (
    // 深い青の大きな面(デザインシステム: 大きな面に使ってよいのは地・面・深い青)
    <section id="contact" className="scroll-mt-[52px] bg-inverse text-on-inverse">
      <div className={`${container} ${sectionPad} flex flex-col items-center gap-6 text-center`}>
        <h2 className="t-section md:!leading-[72px]">
          {c.titleLines[0]}
          <br />
          {c.titleLines[1]}
        </h2>
        <p className="t-lead text-on-inverse-muted">{c.body}</p>
        {contactEmail ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a href={`mailto:${contactEmail}`} className="sl-btn sl-btn--on-inverse sl-btn--pill sl-btn--lg !h-12 !px-7">
              {c.emailButton}
            </a>
            <span className="font-mono text-[15px] leading-6">{contactEmail}</span>
          </div>
        ) : (
          <p className="t-body text-on-inverse-muted">{c.pending}</p>
        )}
      </div>
    </section>
  );
}

export function Footer({ lang, dict }: WithLang) {
  const f = dict.footer;
  const col = "flex flex-col gap-2";
  const head = "font-bold text-text";
  return (
    <footer id="company" className="scroll-mt-[52px] bg-bg-subtle">
      <div className={`${container} flex flex-col gap-10 pt-16 pb-8`}>
        <div className="grid grid-cols-1 gap-8 text-[13px] leading-[22px] text-text-muted sm:grid-cols-2 lg:grid-cols-4">
          <div className={col}>
            <h2 className={head}>{f.company.title}</h2>
            {f.company.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <div className={col}>
            <h2 className={head}>{f.services.title}</h2>
            {f.services.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <nav aria-label={f.sitemap} className={col}>
            <h2 className={head}>{f.sitemap}</h2>
            {[...navItems(dict).filter((i) => i.href !== "#company"), { href: "#contact", label: dict.nav.contact }].map((i) => (
              <a key={i.href} href={i.href} className="sl-nav-link w-fit">
                {i.label}
              </a>
            ))}
          </nav>
          <div className={col}>
            <h2 className={head}>{f.contact}</h2>
            {contactEmail && (
              <a href={`mailto:${contactEmail}`} className="sl-nav-link w-fit">
                {contactEmail}
              </a>
            )}
            <span>{f.web}</span>
            <span className="flex gap-4">
              <Link href="/ja" hrefLang="ja" lang="ja" aria-current={lang === "ja" ? "page" : undefined} className="sl-nav-link">
                日本語
              </Link>
              <Link href="/en" hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined} className="sl-nav-link">
                English
              </Link>
            </span>
          </div>
        </div>
        <div className="t-caption border-t border-border-strong pt-5 text-text-muted">
          © {new Date().getFullYear()} {f.copyrightName}. {f.rights}
        </div>
      </div>
    </footer>
  );
}
