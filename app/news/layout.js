import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Новости и события школы",
  description:
    "Последние новости, победы на олимпиадах, объявления и события частной школы New Generation School (NGS / НОУ «Новое Поколение») в Фергане.",
  path: "/news",
  keywords: [
    "новости NGS Фергана",
    "события школы Новое Поколение",
    "олимпиады New Generation School",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", path: "/" },
  { name: "Новости", path: "/news" },
]);

export default function NewsLayout({ children }) {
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
