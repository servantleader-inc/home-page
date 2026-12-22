import type { Locale } from "./i18n";

export type Dictionary = {
  meta: { title: string; description: string; ogDescription: string };
  nav: { about: string; services: string; product: string; team: string; company: string; contact: string; menu: string };
  langSwitch: { label: string; target: string };
  hero: { overline: string; titleLines: [string, string]; lead: string; primary: string; secondary: string };
  about: { overline: string; statement: [string, string]; lead: [string, string]; principles: { label: string; title: string; body: string }[] };
  product: {
    label: string;
    name: string;
    tagline: string;
    cta: string;
    mock: {
      nav: string[];
      heading: string;
      add: string;
      unit: string;
      stats: { name: string; count: string }[];
      people: { name: string; dept: string }[];
    };
  };
  services: { items: { num: string; title: string; body: string }[]; cta: string };
  team: { overline: string; title: string; description: string; members: { name: string; reading: string; initial: string }[] };
  contact: { titleLines: [string, string]; body: string; emailButton: string; pending: string };
  footer: {
    company: { title: string; lines: string[] };
    services: { title: string; lines: string[] };
    sitemap: string;
    contact: string;
    web: string;
    rights: string;
    copyrightName: string;
  };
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
  hero: {
    overline: "自社プロダクト ・ システム開発 ・ ITコンサルティング",
    titleLines: ["事業のとなりに、", "奉仕する技術パートナーを"],
    lead: "つくる力と、支える力の両方で。",
    primary: "ご相談・お問い合わせ",
    secondary: "事業内容を見る",
  },
  about: {
    overline: "私たちの姿勢",
    statement: ["We serve,", "therefore we lead."],
    lead: ["先導するのではなく、支え、共に進む。", "お客様やユーザーの内側に立って、意思決定と実装を後押しします。"],
    principles: [
      { label: "Listen.", title: "傾聴する", body: "意思決定者と現場、両方の声に耳を傾け、本質的な課題を言葉にします。" },
      { label: "Co-create.", title: "共に創る", body: "戦略・要件・設計をお客様と一体で考え、同じチームとして進めます。" },
      { label: "Ship.", title: "形にする", body: "プロトタイプから本番運用まで、品質と速度のバランスを取りながら届けます。" },
      { label: "Hand off.", title: "託す", body: "ナレッジと運用を引き継ぎ、お客様自身が進化を続けられる状態を残します。" },
    ],
  },
  product: {
    label: "01 自社プロダクト開発",
    name: "人材管理システム",
    tagline: "働く人と組織を、まっすぐ支える。",
    cta: "導入を相談する",
    mock: {
      nav: ["ホーム", "メンバー", "組織図", "設定"],
      heading: "メンバー",
      add: "＋ 追加",
      unit: "名",
      stats: [
        { name: "開発部", count: "12" },
        { name: "営業部", count: "8" },
        { name: "管理部", count: "5" },
      ],
      people: [
        { name: "伊藤 颯希", dept: "開発部" },
        { name: "堀田 大智", dept: "開発部" },
        { name: "森下 剛", dept: "管理部" },
      ],
    },
  },
  services: {
    items: [
      { num: "02", title: "システム・アプリ開発", body: "Webサービスや業務システム、モバイルアプリを、要件定義からリリース後の運用まで。" },
      { num: "03", title: "ITコンサルティング", body: "IT活用やDXの方針づくりから、ツール選定、開発体制づくりまで伴走します。" },
    ],
    cta: "相談する",
  },
  team: {
    overline: "メンバー",
    title: "3人の、小さく強いチーム。",
    description: "少人数だからこそ、一人ひとりがお客様と直接向き合います。",
    members: [
      { name: "伊藤 颯希", reading: "Satsuki Ito", initial: "伊" },
      { name: "堀田 大智", reading: "Daichi Hotta", initial: "堀" },
      { name: "森下 剛", reading: "Go Morishita", initial: "森" },
    ],
  },
  contact: {
    titleLines: ["次の一歩を、", "一緒に踏み出しませんか。"],
    body: "開発のご相談、プロダクトへのお問い合わせ、ITまわりのお悩みなど。",
    emailButton: "メールで相談する",
    pending: "お問い合わせ窓口は準備中です。",
  },
  footer: {
    company: { title: "会社概要", lines: ["株式会社サーバントリーダー", "代表取締役社長 森下 剛", "メンバー 3名"] },
    services: { title: "事業内容", lines: ["自社プロダクト開発", "システム・アプリ開発", "ITコンサルティング"] },
    sitemap: "サイトマップ",
    contact: "お問い合わせ",
    web: "www.servantleader-inc.com",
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
  hero: {
    overline: "Products · Development · Consulting",
    titleLines: ["Technology that", "serves beside you"],
    lead: "We build, and we support.",
    primary: "Get in touch",
    secondary: "See our services",
  },
  about: {
    overline: "Our stance",
    statement: ["We serve,", "therefore we lead."],
    lead: ["Not leading from the front, but supporting and moving together. ", "We stand inside your team and help you decide and deliver."],
    principles: [
      { label: "Listen.", title: "Listen", body: "We hear both decision makers and the front line, and put the real problem into words." },
      { label: "Co-create.", title: "Co-create", body: "We shape strategy, requirements and design together with you, as one team." },
      { label: "Ship.", title: "Ship", body: "From prototype to production, we deliver with a balance of quality and speed." },
      { label: "Hand off.", title: "Hand off", body: "We transfer knowledge and operations so you can keep evolving on your own." },
    ],
  },
  product: {
    label: "01 In-house product",
    name: "Talent management system",
    tagline: "Supporting people and organizations, straight up.",
    cta: "Ask about it",
    mock: {
      nav: ["Home", "People", "Org chart", "Settings"],
      heading: "People",
      add: "+ Add",
      unit: "",
      stats: [
        { name: "Engineering", count: "12" },
        { name: "Sales", count: "8" },
        { name: "Operations", count: "5" },
      ],
      people: [
        { name: "Satsuki Ito", dept: "Engineering" },
        { name: "Daichi Hotta", dept: "Engineering" },
        { name: "Go Morishita", dept: "Operations" },
      ],
    },
  },
  services: {
    items: [
      { num: "02", title: "Software & apps", body: "Web services, business systems and mobile apps, from requirements to operations after launch." },
      { num: "03", title: "IT consulting", body: "From IT and DX direction to choosing tools and building your development team." },
    ],
    cta: "Talk to us",
  },
  team: {
    overline: "Team",
    title: "A small, strong team of three.",
    description: "Because we are small, every one of us works directly with our clients.",
    members: [
      { name: "Satsuki Ito", reading: "伊藤 颯希", initial: "S" },
      { name: "Daichi Hotta", reading: "堀田 大智", initial: "D" },
      { name: "Go Morishita", reading: "森下 剛", initial: "G" },
    ],
  },
  contact: {
    titleLines: ["Let's take the next step", "together."],
    body: "A development project, a question about our product, or an IT challenge.",
    emailButton: "Email us",
    pending: "Our contact channel is being prepared.",
  },
  footer: {
    company: { title: "Company", lines: ["Servant Leader Inc.", "Go Morishita, President and CEO", "3 members"] },
    services: { title: "Services", lines: ["In-house products", "Software & apps", "IT consulting"] },
    sitemap: "Sitemap",
    contact: "Contact",
    web: "www.servantleader-inc.com",
    rights: "All rights reserved.",
    copyrightName: "Servant Leader",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ja, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
