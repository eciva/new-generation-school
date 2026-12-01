import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Поступление и подача заявки в школу NGS Фергана",
  description:
    "Подайте онлайн-заявку на поступление в частную школу New Generation School (NGS / НОУ «Новое Поколение») в Фергане. Запись на диагностику, экскурсию по кампусу на ул. Мустакиллик, 228 и консультацию приемной комиссии.",
  path: "/apply",
  keywords: [
    "поступить в NGS Фергана",
    "прием в школу Новое Поколение",
    "запись в частную школу Фергана",
    "приемная комиссия New Generation School",
    "Yangi Avlod maktabiga qabul",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", path: "/" },
  { name: "Подать заявку", path: "/apply" },
]);

export default function ApplyLayout({ children }) {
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
