export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ja";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const siteUrl = "https://www.servantleader-inc.com";

/**
 * 問い合わせ先メールアドレス。空文字のあいだは連絡先ボタンを表示しない。
 * TODO: 公開用アドレスが決まったら設定する。
 */
export const contactEmail = "";
