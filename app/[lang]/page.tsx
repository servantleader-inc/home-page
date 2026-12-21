import { notFound } from "next/navigation";
import { getDictionary } from "../_lib/dictionaries";
import { contactEmail, hasLocale, siteUrl } from "../_lib/i18n";
import {
  About,
  Company,
  Contact,
  Footer,
  Header,
  Hero,
  Product,
  Services,
  Team,
} from "../_components/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Servant Leader",
    legalName: "株式会社サーバントリーダー",
    alternateName: "サーバントリーダー",
    email: contactEmail,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    description: dict.meta.description,
    numberOfEmployees: { "@type": "QuantitativeValue", value: 3 },
  };

  return (
    <div className="flex w-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header lang={lang} dict={dict} />
      <main className="flex flex-col">
        <Hero dict={dict} />
        <About dict={dict} />
        <Services dict={dict} />
        <Product dict={dict} />
        <Team lang={lang} dict={dict} />
        <Company dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer lang={lang} dict={dict} />
    </div>
  );
}
