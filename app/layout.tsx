import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Servant Leader Consulting | ITで事業を導くパートナー",
  description:
    "Servant Leader Consultingは、奉仕型リーダーシップを核に、戦略・テクノロジー・組織を一体で支援するITサービス・コンサルティング会社です。クラウド・AI・DX・内製化伴走を通して、お客様の事業成長を後押しします。",
  openGraph: {
    title: "Servant Leader Consulting",
    description:
      "戦略・テクノロジー・組織を一体で支援する、奉仕型ITコンサルティング。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
