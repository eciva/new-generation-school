import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Образовательные программы (Дошколята — 11 класс)",
  description:
    "Учебные программы частной школы New Generation School (NGS / НОУ «Новое Поколение») в Фергане: дошкольное отделение 5–7 лет, начальная 1–4, средняя 5–9 и старшая школа 10–11 классы, STEM, IT, IELTS и SAT.",
  path: "/programs",
  keywords: [
    "программы обучения NGS",
    "учебная программа Новое Поколение Фергана",
    "дошкольное отделение Фергана",
    "начальная школа Фергана",
    "старшая школа IELTS SAT Фергана",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", path: "/" },
  { name: "Программы обучения", path: "/programs" },
]);

export default function ProgramsLayout({ children }) {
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
