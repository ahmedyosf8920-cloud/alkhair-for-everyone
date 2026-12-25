import { association } from "@/lib/association";

export const siteUrl = "https://ahmedyosf8920-cloud.github.io/alkhair-for-everyone";
export const publicPages = [
  { path: "/", label: "الرئيسية" },
  { path: "/about", label: "من نحن" },
  { path: "/activities", label: "أنشطة الجمعية" },
  { path: "/news", label: "الأخبار والمقالات" },
  { path: "/contact", label: "التواصل والتبرع" },
] as const;

export const organization = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${siteUrl}/#association`,
  name: "جمعية الخير للجميع",
  alternateName: ["Al Khair For Everyone Association", "الخير للجميع", "جمعية الخير للجميع بني سويف"],
  url: `${siteUrl}/`,
  logo: `${siteUrl}/__l5e/assets-v1/46314987-cce7-4160-bac6-931402811b12/association-logo.jpg`,
  image: `${siteUrl}/__l5e/assets-v1/46314987-cce7-4160-bac6-931402811b12/association-logo.jpg`,
  description: `جمعية خيرية أهلية في بني سويف، رقم الإشهار ${association.registrationNumber} لسنة ${association.registrationYear}، تعمل داخل ${association.operatingCountry} فقط في المساعدات والتبرعات وكفالة الأسر والتطوع.`,
  foundingDate: `${association.foundedYear}`,
  telephone: "+201147270703",
  areaServed: "EG",
  address: { "@type": "PostalAddress", streetAddress: "كوم أبو خلاد", addressLocality: "مركز ناصر", addressRegion: "بني سويف", addressCountry: "EG" },
  sameAs: [
    "https://www.facebook.com/share/1SKRheGhW8/",
    "https://www.facebook.com/groups/2441241706102404",
    "https://www.instagram.com/alkhair_lilgamee",
    "https://www.youtube.com/@alkhair-lilgamee",
  ],
  contactPoint: { "@type": "ContactPoint", telephone: "+201147270703", contactType: "التواصل والتبرع", availableLanguage: "ar" },
};

export function pageHead(path: string, title: string, description: string, type = "WebPage") {
  const url = `${siteUrl}${path === "/" ? "/" : `${path}/`}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "google-site-verification", content: "0CY0cn8g5x8mUtLWH-kHkCeqR8bD7dXDHJodqZE0XfQ" },
      { name: "google-site-verification", content: "uyJnNc5KdngADdvWkTLw-ENv1NbQ2HNXFjrk33mKs5c" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "ar_EG" },
      { property: "og:site_name", content: "جمعية الخير للجميع" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [organization, { "@type": type, "@id": `${url}#page`, url, name: title, description, inLanguage: "ar", about: { "@id": organization["@id"] } }],
    }) }],
  };
}