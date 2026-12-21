import type { Locale } from "./i18n";

export type Dictionary = {
  meta: { title: string; description: string; ogDescription: string };
  nav: { about: string; services: string; product: string; team: string; company: string; contact: string; menu: string };
  langSwitch: { label: string; target: string };
  sections: { about: string; services: string; product: string; team: string; company: string; contact: string };
  hero: { overline: string; titleLines: [string, string, string]; lead: string; primary: string; secondary: string };
  about: { title: [string, string]; description: string; quote: [string, string]; quoteFooter: string; principles: { label: string; title: string; body: string }[] };
  services: { title: [string, string]; description: string; items: { title: string; body: string; scope: string[] }[] };
  product: {
    title: [string, string];
    description: string;
    tag: string;
    name: string;
    body: string;
    points: string[];
    mock: { nav: string[]; heading: string; rows: { name: string; count: string }[] };
  };
  team: { title: [string, string]; description: string; members: { name: string; reading: string }[] };
  company: { title: string; rows: { k: string; v: string }[] };
  contact: { title: [string, string]; body: string; emailButton: string; emailLabel: string; pending: string };
  footer: { tagline: string; sitemap: string; rights: string; copyrightName: string };
};

const ja: Dictionary = {
  meta: {
    title: "Servant Leader | 自社開発からコンサルティングまで手がけるITカンパニー",
    description:
      "Servant Leader（サーバントリーダー）は、自社プロダクト開発からシステム開発、ITコンサルティングまでを一貫して手がける総合ITカンパニーです。",
    ogDescription: "自社プロダクト開発からITコンサルティングまで手がける総合ITカンパニー。",
  },
  nav: { about: "私たちについて", services: "事業内容", product: "プロダクト", team: "メンバー", company: "会社概要", contact: "お問い合わせ", menu: "メニュー" },
  langSwitch: { label: "English", target: "en" },
  sections: { about: "About", services: "Services", product: "Product", team: "Team", company: "Company", contact: "Contact" },
  hero: {
    overline: "自社プロダクト ・ システム開発 ・ ITコンサルティング",
    titleLines: ["事業のとなりに、", "奉仕する技術", "パートナーを"],
    lead: "Servant Leader は、自社プロダクトの開発から、システム開発、ITコンサルティングまでを一貫して手がける総合ITカンパニーです。つくる力と支える力の両方で、お客様の事業を前に進めます。",
    primary: "ご相談・お問い合わせ",
    secondary: "事業内容を見る",
  },
  about: {
    title: ["先導するのではなく、", "支え、共に進む"],
    description:
      "サーバントリーダーシップを哲学に。指示型ではなく、お客様やユーザーの内側に立って意思決定と実装を後押しします。自らプロダクトをつくる会社だからこそ、現場で使える技術をお届けします。",
    quote: ["We serve,", "therefore we lead."],
    quoteFooter: "私たちの姿勢",
    principles: [
      { label: "Listen.", title: "傾聴する", body: "意思決定者と現場、両方の声に耳を傾け、本質的な課題を言葉にします。" },
      { label: "Co-create.", title: "共に創る", body: "戦略・要件・設計をお客様と一体で考え、同じチームとして進めます。" },
      { label: "Ship.", title: "形にする", body: "プロトタイプから本番運用まで、品質と速度のバランスを取りながら届けます。" },
      { label: "Hand off.", title: "託す", body: "ナレッジと運用を引き継ぎ、お客様自身が進化を続けられる状態を残します。" },
    ],
  },
  services: {
    title: ["つくるところから、", "支えるところまで"],
    description: "自社プロダクトで培った開発力を、お客様の課題解決にも生かしています。",
    items: [
      { title: "自社プロダクト開発", body: "業務の課題から生まれた自社サービスを企画・開発・運営しています。", scope: ["企画", "設計・開発", "運用・改善"] },
      { title: "システム・アプリ開発", body: "Webサービスや業務システム、モバイルアプリを、要件定義からリリース後の運用まで支援します。", scope: ["要件定義", "Web / モバイル", "運用保守"] },
      { title: "ITコンサルティング", body: "IT活用やDXの方針づくりから、ツール選定、開発体制づくりまで伴走します。", scope: ["IT戦略", "DX推進", "体制づくり"] },
    ],
  },
  product: {
    title: ["働く人と組織を、", "まっすぐ支える"],
    description: "私たちが自社で開発しているプロダクトです。",
    tag: "自社プロダクト",
    name: "人材管理システム",
    body: "社員の情報を一か所にまとめ、組織づくりと人材の活用を支えるシステムです。",
    points: ["人材情報の一元管理", "組織づくりの支援"],
    mock: {
      nav: ["ホーム", "メンバー", "組織図", "設定"],
      heading: "メンバー",
      rows: [
        { name: "開発部", count: "12名" },
        { name: "営業部", count: "8名" },
        { name: "管理部", count: "5名" },
      ],
    },
  },
  team: {
    title: ["3人の、", "小さく強いチーム"],
    description: "少人数だからこそ、一人ひとりがお客様と直接向き合います。",
    members: [
      { name: "伊藤 颯希", reading: "Satsuki Ito" },
      { name: "堀田 大智", reading: "Daichi Hotta" },
      { name: "森下 剛", reading: "Go Morishita" },
    ],
  },
  company: {
    title: "会社概要",
    rows: [
      { k: "社名", v: "株式会社サーバントリーダー（Servant Leader）" },
      { k: "代表者", v: "代表取締役社長 森下 剛" },
      { k: "事業内容", v: "自社プロダクト開発 / システム・アプリ開発 / ITコンサルティング" },
      { k: "メンバー", v: "3名" },
      { k: "Web", v: "www.servantleader-inc.com" },
      { k: "お問い合わせ", v: "info@servantleader-inc.com" },
    ],
  },
  contact: {
    title: ["次の一歩を、", "一緒に踏み出しませんか"],
    body: "開発のご相談、プロダクトへのお問い合わせ、ITまわりのお悩みなど、お気軽にご連絡ください。",
    emailButton: "メールで相談する",
    emailLabel: "Email",
    pending: "お問い合わせ窓口は準備中です。",
  },
  footer: {
    tagline: "自社プロダクト開発からITコンサルティングまで手がける総合ITカンパニー。",
    sitemap: "サイトマップ",
    rights: "All rights reserved.",
    copyrightName: "株式会社サーバントリーダー",
  },
};

const en: Dictionary = {
  meta: {
    title: "Servant Leader | An IT company from in-house products to consulting",
    description:
      "Servant Leader is an IT company that builds its own products and also delivers software development and IT consulting for clients.",
    ogDescription: "An IT company that builds its own products and supports clients from development to consulting.",
  },
  nav: { about: "About", services: "Services", product: "Product", team: "Team", company: "Company", contact: "Contact", menu: "Menu" },
  langSwitch: { label: "日本語", target: "ja" },
  sections: { about: "About", services: "Services", product: "Product", team: "Team", company: "Company", contact: "Contact" },
  hero: {
    overline: "Products · Development · Consulting",
    titleLines: ["Technology that", "serves your business,", "side by side"],
    lead: "Servant Leader is an IT company that builds its own products and delivers software development and IT consulting. We move our clients' businesses forward by both building and supporting.",
    primary: "Get in touch",
    secondary: "See our services",
  },
  about: {
    title: ["Not leading from the front,", "but supporting and moving together"],
    description:
      "Servant leadership is our philosophy. Rather than giving orders, we stand inside our clients' and users' teams and help them decide and deliver. Because we build products ourselves, we bring technology that works in practice.",
    quote: ["We serve,", "therefore we lead."],
    quoteFooter: "Our stance",
    principles: [
      { label: "Listen.", title: "Listen", body: "We hear both decision makers and the front line, and put the real problem into words." },
      { label: "Co-create.", title: "Co-create", body: "We shape strategy, requirements and design together with you, as one team." },
      { label: "Ship.", title: "Ship", body: "From prototype to production, we deliver with a balance of quality and speed." },
      { label: "Hand off.", title: "Hand off", body: "We transfer knowledge and operations so you can keep evolving on your own." },
    ],
  },
  services: {
    title: ["From building", "to supporting"],
    description: "The engineering we sharpen on our own products also goes into solving our clients' problems.",
    items: [
      { title: "In-house products", body: "We plan, build and run our own services, born from real business problems.", scope: ["Planning", "Design & build", "Operations"] },
      { title: "Software & app development", body: "Web services, business systems and mobile apps, from requirements to operations after launch.", scope: ["Requirements", "Web / Mobile", "Maintenance"] },
      { title: "IT consulting", body: "We help you set IT and DX direction, choose tools and build your development team.", scope: ["IT strategy", "DX", "Team building"] },
    ],
  },
  product: {
    title: ["Supporting people", "and organizations"],
    description: "A product we build in-house.",
    tag: "In-house product",
    name: "Talent management system",
    body: "A system that brings employee information into one place and supports building organizations and making the most of people.",
    points: ["One place for people data", "Support for building teams"],
    mock: {
      nav: ["Home", "People", "Org chart", "Settings"],
      heading: "People",
      rows: [
        { name: "Engineering", count: "12" },
        { name: "Sales", count: "8" },
        { name: "Operations", count: "5" },
      ],
    },
  },
  team: {
    title: ["A small,", "strong team of three"],
    description: "Because we are small, every one of us works directly with our clients.",
    members: [
      { name: "Satsuki Ito", reading: "伊藤 颯希" },
      { name: "Daichi Hotta", reading: "堀田 大智" },
      { name: "Go Morishita", reading: "森下 剛" },
    ],
  },
  company: {
    title: "Company profile",
    rows: [
      { k: "Name", v: "Servant Leader (株式会社サーバントリーダー)" },
      { k: "Representative", v: "Go Morishita, President and CEO" },
      { k: "Business", v: "In-house products / Software & app development / IT consulting" },
      { k: "Members", v: "3" },
      { k: "Web", v: "www.servantleader-inc.com" },
      { k: "Contact", v: "info@servantleader-inc.com" },
    ],
  },
  contact: {
    title: ["Let's take", "the next step together"],
    body: "Whether it's a development project, a question about our product or an IT challenge, feel free to reach out.",
    emailButton: "Email us",
    emailLabel: "Email",
    pending: "Our contact channel is being prepared.",
  },
  footer: {
    tagline: "An IT company from in-house products to IT consulting.",
    sitemap: "Sitemap",
    rights: "All rights reserved.",
    copyrightName: "Servant Leader",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ja, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
