import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Университеты выпускников и поступление за рубеж",
  description:
    "География поступлений выпускников New Generation School (NGS / «Новое Поколение» Фергана): ведущие университеты США, Европы, Азии, России и Узбекистана. 98% поступлений и международные гранты.",
  path: "/universities",
  keywords: [
    "выпускники NGS Фергана",
    "университеты выпускников Новое Поколение",
    "поступление за рубеж из Ферганы",
    "гранты в зарубежные вузы Узбекистан",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", path: "/" },
  { name: "Университеты выпускников", path: "/universities" },
]);

export default function UniversitiesLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
