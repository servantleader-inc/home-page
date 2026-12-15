import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import { getDictionary } from "../_lib/dictionaries";
import { hasLocale, locales, siteUrl } from "../_lib/i18n";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// 日本語グリフ用。latin は Geist が担うので preload しない
const notoJp = Noto_Sans_JP({ variable: "--font-noto-jp", subsets: ["latin"], preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { ja: "/ja", en: "/en", "x-default": "/ja" },
    },
    openGraph: {
      title: "Servant Leader",
      description: dict.meta.ogDescription,
      type: "website",
      url: `/${lang}`,
      siteName: "Servant Leader",
      locale: lang === "ja" ? "ja_JP" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${notoJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
