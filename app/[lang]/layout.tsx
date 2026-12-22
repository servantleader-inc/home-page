import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import { getDictionary } from "../_lib/dictionaries";
import { hasLocale, locales, siteUrl } from "../_lib/i18n";

// デザインシステムの書体: Mac / iPhone は Hiragino Sans、それ以外は Noto Sans JP。
// Hiragino がある環境では使われないので preload しない
const notoJp = Noto_Sans_JP({ variable: "--font-noto-jp", subsets: ["latin"], preload: false });

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1430" },
  ],
};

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
      className={`${notoJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
