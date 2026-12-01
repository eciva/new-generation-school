import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Галерея кампуса и школьной жизни",
  description:
    "Фото и видео кампуса, учебных классов, лабораторий и мероприятий частной школы New Generation School (NGS / «Новое Поколение») в Фергане.",
  path: "/gallery",
  keywords: [
    "фото школы NGS Фергана",
    "кампус Новое Поколение Фергана",
    "галерея New Generation School",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", path: "/" },
  { name: "Галерея", path: "/gallery" },
]);

export default function GalleryLayout({ children }) {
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
