import Link from "next/link";

const services = [
  {
    num: "01",
    en: "Strategy & Advisory",
    ja: "DX戦略アドバイザリー",
    body: "事業課題の言語化から、3〜5ヵ年のテクノロジー戦略策定、KPI設計までを経営層と並走します。",
    scope: ["ロードマップ策定", "投資計画", "PoC設計", "推進体制構築"],
  },
  {
    num: "02",
    en: "AI & Data Engineering",
    ja: "AI・データ活用",
    body: "生成AIから機械学習基盤、データ統合まで、ビジネス価値からの逆算で導入と内製化を支援します。",
    scope: ["RAG / LLMアプリ", "MLOps", "データ基盤設計", "AIガバナンス"],
  },
  {
    num: "03",
    en: "Cloud & Platform",
    ja: "クラウド & プラットフォーム",
    body: "AWS / GCP / Azure を横断したアーキテクチャ設計と、SRE・コスト最適化、大規模移行を推進します。",
    scope: ["アーキテクチャ設計", "クラウド移行", "SRE導入", "コスト最適化"],
  },
  {
    num: "04",
    en: "Product & Embedded Team",
    ja: "プロダクト開発・内製化伴走",
    body: "新規プロダクトの立ち上げから、内製エンジニアリング組織のスケールまで、技術と組織の両面で支援します。",
    scope: ["MVP開発", "レガシー刷新", "EM代行", "エンジニア採用支援"],
  },
];

const works = [
  {
    year: "2025",
    industry: "金融 / 大手保険",
    title: "30年稼働の基幹システムを、止めずに段階刷新。",
    body: "コア機能をクラウドネイティブ構成へ。月次バッチ時間を78%削減し、新サービスのリードタイムを6ヶ月→2週間に短縮。",
    role: "戦略策定 / アーキテクチャ / 内製化支援",
  },
  {
    year: "2024",
    industry: "小売 / SPAブランド",
    title: "店舗とECを束ねる、需要予測の内製化。",
    body: "全店POSとEC行動ログを統合データ基盤へ。需要予測モデルを内製チームで運用し、在庫廃棄ロスを年▲21%へ。",
    role: "データ基盤 / MLOps / 組織立ち上げ",
  },
  {
    year: "2024",
    industry: "製造 / グローバル拠点",
    title: "ナレッジを横断検索する、RAG業務支援基盤。",
    body: "多言語の技術文書とサポート問い合わせを統合検索する基盤を構築。一次回答時間を1/4へ。",
    role: "AIユースケース設計 / RAG実装 / 運用設計",
  },
];

const insights = [
  {
    date: "2026.04.18",
    category: "Insight",
    title: "生成AI導入の壁を越える、PoCから運用までの5つの分岐点",
  },
  {
    date: "2026.03.27",
    category: "News",
    title: "金融機関向け生成AIガバナンス支援プログラムを開始しました",
  },
  {
    date: "2026.02.14",
    category: "Event",
    title: "登壇: CTO Summit Tokyo 2026 「内製化を支える伴走の設計」",
  },
];

const principles = [
  {
    label: "Listen.",
    ja: "傾聴する",
    body: "意思決定者と現場、両方の声に耳を傾け、本質課題を言語化します。",
  },
  {
    label: "Co-create.",
    ja: "共に創る",
    body: "戦略・要件・アーキテクチャをお客様チームと一体で設計します。",
  },
  {
    label: "Ship.",
    ja: "形にする",
    body: "プロトタイプから本番稼働まで、品質と速度のバランスを取り推進します。",
  },
  {
    label: "Hand off.",
    ja: "託す",
    body: "ナレッジと運用を移管し、お客様自身が進化を続けられる体制を残します。",
  },
];

const industries = [
  "金融・保険",
  "小売・流通",
  "製造・モビリティ",
  "ヘルスケア",
  "公共・自治体",
  "通信・メディア",
  "エネルギー",
  "教育",
];

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <Header />
      <main className="flex flex-col">
        <Hero />
        <Meta />
        <About />
        <Services />
        <Works />
        <Insights />
        <Company />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Servant Leader Consulting"
      className={className}
    >
      <rect width="40" height="40" rx="9" fill="#65BBE9" />
      <rect x="10" y="11" width="16" height="4" rx="2" fill="#ffffff" />
      <rect x="12" y="18" width="16" height="4" rx="2" fill="#ffffff" />
      <rect x="14" y="25" width="16" height="4" rx="2" fill="#ffffff" />
    </svg>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Servant Leader Consulting — Home"
      className={`group flex items-center gap-2.5 ${className}`}
    >
      <LogoMark className="h-7 w-7 shrink-0 transition-transform group-hover:rotate-[-4deg]" />
      <span className="flex flex-col leading-[1.05]">
        <span className="text-[14.5px] font-semibold tracking-[-0.012em]">
          Servant&nbsp;Leader
        </span>
        <span className="mt-[3px] flex items-center gap-1.5">
          <span aria-hidden className="h-px w-3 bg-[var(--border-strong)]" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-[var(--muted)]">
            Consulting
          </span>
        </span>
      </span>
    </Link>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur">
      <div aria-hidden className="top-accent-bar h-[3px] w-full" />
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-[13px] text-[var(--muted)] md:flex">
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="#services">
            Services
          </a>
          <a className="nav-link" href="#works">
            Works
          </a>
          <a className="nav-link" href="#insights">
            Insights
          </a>
          <a className="nav-link" href="#company">
            Company
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            className="hidden text-[13px] text-[var(--muted)] hover:text-foreground transition-colors sm:inline"
            href="#"
          >
            JP / EN
          </a>
          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--foreground)] bg-[var(--foreground)] px-3.5 text-[13px] font-medium text-[var(--background)] transition-opacity hover:opacity-90"
          >
            Contact
            <Arrow className="h-3 w-3" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative border-b border-[var(--border)]">
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="mb-8 flex items-center gap-3 text-[12px] text-[var(--muted)] animate-fade-up">
              <span
                aria-hidden
                className="h-px w-8 bg-[var(--accent)]"
              />
              <span className="font-mono tracking-[0.1em]">
                IT SERVICES & CONSULTING — EST. 2018
              </span>
            </p>
            <h1
              className="text-[40px] font-semibold leading-[1.18] tracking-[-0.01em] sm:text-[56px] sm:leading-[1.12] md:text-[68px] animate-fade-up"
              style={{ animationDelay: "0.04s" }}
            >
              事業のとなりに、
              <br />
              <span className="accent-underline">奉仕する技術</span>
              <br className="hidden sm:block" />
              パートナーを<span className="text-[var(--accent)]">。</span>
            </h1>
          </div>
          <div className="flex flex-col gap-8 md:col-span-4 md:pt-3">
            <p
              className="max-w-md text-[15px] leading-[1.95] text-[var(--muted)] animate-fade-up"
              style={{ animationDelay: "0.08s" }}
            >
              Servant Leader Consulting は、戦略・テクノロジー・組織を一体で支援する
              IT コンサルティングファームです。
              お客様のビジョンに寄り添い、内製化までを見据えた持続可能なソリューションを共に創ります。
            </p>
            <div
              className="flex flex-col gap-2 animate-fade-up"
              style={{ animationDelay: "0.12s" }}
            >
              <a
                href="#contact"
                className="group inline-flex h-12 w-fit items-center gap-2 rounded-md bg-[var(--foreground)] px-5 text-[14px] font-medium text-[var(--background)] transition-opacity hover:opacity-90"
              >
                ご相談・お問い合わせ
                <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#services"
                className="inline-flex w-fit items-center gap-1.5 px-1 py-2 text-[13px] text-[var(--accent-ink)] hover:underline"
              >
                サービス概要を見る
                <Arrow className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Meta() {
  const items = [
    { label: "Founded", value: "2018" },
    { label: "Engineers", value: "82名" },
    { label: "Projects", value: "120+" },
    { label: "HQ", value: "東京・丸の内" },
  ];
  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 divide-x divide-[var(--border)] px-0 md:grid-cols-4">
        {items.map((i) => (
          <div key={i.label} className="px-6 py-7">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-2)]">
              <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {i.label}
            </p>
            <p className="mt-2 text-[22px] font-semibold tracking-tight md:text-[26px]">
              {i.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHead({
  index,
  en,
  ja,
  description,
  link,
}: {
  index: string;
  en: string;
  ja: React.ReactNode;
  description?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="grid gap-8 border-b border-[var(--border)] pb-10 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-2)]">
          <span aria-hidden className="h-px w-6 bg-[var(--accent)]" />
          <span>
            {index} — <span className="text-foreground">{en}</span>
          </span>
        </p>
        <h2 className="mt-4 text-[28px] font-semibold leading-tight tracking-tight sm:text-[34px] md:text-[40px]">
          {ja}
        </h2>
      </div>
      {(description || link) && (
        <div className="flex flex-col justify-end gap-5 md:col-span-7 md:col-start-6 md:items-start">
          {description && (
            <p className="max-w-xl text-[15px] leading-[1.95] text-[var(--muted)]">
              {description}
            </p>
          )}
          {link && (
            <a
              href={link.href}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-ink)] hover:underline"
            >
              {link.label}
              <Arrow className="h-3 w-3" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead
          index="01"
          en="About"
          ja={
            <>
              先導するのではなく、
              <br />
              <span className="accent-underline">支え、共に進む</span>。
            </>
          }
          description="サーバントリーダーシップを哲学に。指示型ではなく、お客様チームの内側に立って意思決定と実装を後押しします。短期の成果と、長く続く力を同時に残すことを大切にしています。"
        />

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-x-10">
          <blockquote className="relative md:col-span-5">
            <span
              aria-hidden
              className="absolute -left-1 -top-6 font-serif text-[88px] leading-none text-[var(--accent)] md:-top-8 md:text-[108px]"
            >
              “
            </span>
            <p className="relative text-[22px] font-semibold leading-[1.55] tracking-tight md:text-[26px]">
              We serve,
              <br />
              therefore we lead.
            </p>
            <footer className="mt-5 flex items-center gap-3 text-[13px] text-[var(--muted)]">
              <span aria-hidden className="h-px w-6 bg-[var(--accent)]" />
              創業のことば
            </footer>
          </blockquote>
          <ol className="md:col-span-7">
            {principles.map((p, i) => (
              <li
                key={p.label}
                className={`grid grid-cols-[64px_1fr] items-start gap-6 py-6 ${
                  i !== principles.length - 1
                    ? "border-b border-[var(--border)]"
                    : ""
                }`}
              >
                <span className="font-mono text-[12px] tracking-[0.08em] text-[var(--subtle)]">
                  0{i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[18px] font-semibold tracking-tight">
                      {p.ja}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[var(--accent-2)]">
                      {p.label}
                    </span>
                  </div>
                  <p className="text-[14px] leading-[1.95] text-[var(--muted)]">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead
          index="02"
          en="Services"
          ja={
            <>
              戦略から実装、内製化まで。
              <br />
              4つのコアサービス。
            </>
          }
          description="戦略立案、要件定義、設計・開発、組織立ち上げまで。お客様のフェーズに合わせ、必要な専門性をシームレスにご提供します。"
        />

        <ul className="mt-4">
          {services.map((s) => (
            <li
              key={s.num}
              className="row-rail grid grid-cols-1 gap-y-6 border-b border-[var(--border)] py-10 md:grid-cols-12 md:gap-x-10"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-[44px] leading-none tracking-[-0.02em] text-[var(--accent)] md:text-[56px]">
                  {s.num}
                </p>
                <p className="mt-3 font-mono text-[12px] tracking-[0.04em] text-[var(--accent-2)]">
                  {s.en}
                </p>
                <h3 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight md:text-[26px]">
                  {s.ja}
                </h3>
              </div>
              <p className="text-[15px] leading-[1.95] text-[var(--muted)] md:col-span-5">
                {s.body}
              </p>
              <ul className="flex flex-wrap gap-1.5 self-start md:col-span-4 md:justify-end">
                {s.scope.map((sc) => (
                  <li
                    key={sc}
                    className="rounded-full border border-[var(--border-blue)] bg-[var(--background)] px-3 py-1 text-[12px] text-[var(--accent-ink)]"
                  >
                    {sc}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--subtle)]">
            Industries
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[var(--muted)]">
            {industries.map((i) => (
              <li key={i} className="after:ml-6 after:text-[var(--accent)] after:content-['/'] last:after:content-['']">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead
          index="03"
          en="Selected Works"
          ja={
            <>
              産業の最前線で、
              <br />
              成果に伴走しています。
            </>
          }
          link={{ href: "#contact", label: "すべての事例を見る" }}
        />

        <ul className="mt-2 divide-y divide-[var(--border)]">
          {works.map((w) => (
            <li
              key={w.title}
              className="row-rail group grid grid-cols-1 gap-y-4 py-10 md:grid-cols-12 md:gap-x-10"
            >
              <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:items-start md:gap-2">
                <span className="font-mono text-[22px] font-semibold tracking-tight text-[var(--accent)] md:text-[26px]">
                  {w.year}
                </span>
                <span className="text-[13px] text-[var(--muted)]">
                  {w.industry}
                </span>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-[20px] font-semibold leading-[1.45] tracking-tight md:text-[24px]">
                  {w.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.95] text-[var(--muted)]">
                  {w.body}
                </p>
              </div>
              <div className="flex items-end justify-between gap-4 md:col-span-3 md:flex-col md:items-end">
                <span className="text-[12px] text-[var(--muted)] md:text-right">
                  Role
                  <br />
                  <span className="text-[var(--foreground)]">{w.role}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[13px] text-[var(--accent-ink)] transition-transform group-hover:translate-x-0.5">
                  詳細
                  <Arrow className="h-3 w-3" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section
      id="insights"
      className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead
          index="04"
          en="News & Insights"
          ja={
            <>
              発信と、
              <br />
              現場からの学び。
            </>
          }
          link={{ href: "#", label: "一覧を見る" }}
        />

        <ul className="mt-2">
          {insights.map((n) => (
            <li
              key={n.title}
              className="row-rail grid grid-cols-1 gap-x-10 gap-y-2 border-b border-[var(--border)] py-7 md:grid-cols-12"
            >
              <div className="flex items-center gap-4 md:col-span-3">
                <span className="font-mono text-[13px] text-[var(--accent-2)]">
                  {n.date}
                </span>
                <span className="inline-flex items-center rounded-sm border border-[var(--border-blue)] bg-[var(--surface-blue-strong)] px-2 py-0.5 text-[11px] tracking-wide text-[var(--accent-ink)]">
                  {n.category}
                </span>
              </div>
              <a
                href="#"
                className="group flex items-center justify-between gap-6 md:col-span-9"
              >
                <span className="text-[16px] leading-[1.7] tracking-tight group-hover:underline">
                  {n.title}
                </span>
                <Arrow className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Company() {
  const rows = [
    { k: "社名", v: "Servant Leader Consulting Inc. / 株式会社サーバントリーダーコンサルティング" },
    { k: "設立", v: "2018年4月" },
    { k: "代表者", v: "代表取締役 山田 健司" },
    { k: "資本金", v: "1億円" },
    { k: "従業員数", v: "82名 (2026年4月現在)" },
    { k: "所在地", v: "〒100-0005 東京都千代田区丸の内 1-1-1 SLビル 12F" },
    { k: "事業内容", v: "ITコンサルティング / システム開発 / AI・データ活用支援 / 内製化伴走" },
    { k: "主要取引先", v: "金融・小売・製造・公共・ヘルスケア領域の上場企業を中心に取引" },
  ];
  return (
    <section id="company" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-28">
        <SectionHead
          index="05"
          en="Company"
          ja={
            <>
              会社概要。
            </>
          }
        />
        <dl className="mt-4 border-b border-[var(--border)]">
          {rows.map((r) => (
            <div
              key={r.k}
              className="grid grid-cols-1 gap-y-1 border-t border-[var(--border)] py-5 md:grid-cols-12 md:gap-x-10 md:py-6"
            >
              <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--subtle)] md:col-span-3">
                {r.k}
              </dt>
              <dd className="text-[15px] leading-[1.85] md:col-span-9">
                {r.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--foreground)] text-[var(--background)]"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-24 sm:py-28 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-3)]">
            06 — Contact
          </p>
          <h2 className="mt-5 text-[32px] font-semibold leading-[1.2] tracking-tight sm:text-[44px] md:text-[52px]">
            次の一歩を、
            <br />
            一緒に踏み出しませんか。
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.95] text-[color-mix(in_srgb,var(--background)_75%,transparent)]">
            初回のヒアリングは無料です。事業の現状と課題感をお聞かせください。
            通常24時間以内に、担当パートナーよりご連絡します。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:contact@servant-leader.example"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-6 text-[14px] font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-90"
            >
              メールで相談する
              <Arrow className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              className="inline-flex h-12 items-center justify-center rounded-md border border-[color-mix(in_srgb,var(--background)_30%,transparent)] px-6 text-[14px] font-medium text-[var(--background)] transition-colors hover:bg-[color-mix(in_srgb,var(--background)_8%,transparent)]"
            >
              会社案内をダウンロード (PDF)
            </a>
          </div>
        </div>
        <dl className="grid grid-cols-1 gap-px self-end overflow-hidden rounded-md bg-[color-mix(in_srgb,var(--background)_18%,transparent)] text-[13px] md:col-span-5">
          <div className="bg-[var(--foreground)] p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-3)]">
              Email
            </dt>
            <dd className="mt-2 font-mono">contact@servant-leader.example</dd>
          </div>
          <div className="bg-[var(--foreground)] p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-3)]">
              Phone
            </dt>
            <dd className="mt-2 font-mono">03-1234-5678 (平日 9:00–18:00)</dd>
          </div>
          <div className="bg-[var(--foreground)] p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-3)]">
              Office
            </dt>
            <dd className="mt-2 leading-[1.85]">
              〒100-0005
              <br />
              東京都千代田区丸の内 1-1-1 SLビル 12F
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      title: "Sitemap",
      items: [
        { label: "About", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Works", href: "#works" },
        { label: "Insights", href: "#insights" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "会社概要", href: "#company" },
        { label: "採用情報", href: "#" },
        { label: "プライバシーポリシー", href: "#" },
        { label: "情報セキュリティ方針", href: "#" },
      ],
    },
    {
      title: "Connect",
      items: [
        { label: "X (Twitter)", href: "#" },
        { label: "LinkedIn", href: "#" },
        { label: "note", href: "#" },
        { label: "GitHub", href: "#" },
      ],
    },
  ];
  return (
    <footer className="border-t border-[var(--border)]">
      <div aria-hidden className="top-accent-bar h-[2px] w-full" />
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-12 md:gap-10">
        <div className="flex flex-col gap-5 md:col-span-5">
          <Logo />
          <p className="max-w-sm text-[13px] leading-[1.85] text-[var(--muted)]">
            戦略・テクノロジー・組織を一体で支援する、
            奉仕型ITコンサルティングファーム。
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
            Servant Leader Consulting Inc.
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} className="flex flex-col gap-3 md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
              {c.title}
            </p>
            <ul className="flex flex-col gap-2 text-[13px] text-[var(--muted)]">
              {c.items.map((i) => (
                <li key={i.label}>
                  <a
                    href={i.href}
                    className="hover:text-foreground transition-colors"
                  >
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="flex flex-col gap-3 md:col-span-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)]">
            Lang
          </p>
          <ul className="flex flex-col gap-2 text-[13px] text-[var(--muted)]">
            <li>
              <a href="#" className="hover:text-foreground transition-colors">
                JP
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors">
                EN
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-6 text-[12px] text-[var(--subtle)]">
          <span>© 2026 Servant Leader Consulting Inc. All rights reserved.</span>
          <span className="font-mono">Tokyo, Japan</span>
        </div>
      </div>
    </footer>
  );
}
