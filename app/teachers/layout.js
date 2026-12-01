import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Преподаватели и наставники школы",
  description:
    "Педагогический состав частной школы New Generation School (NGS / НОУ «Новое Поколение») в Фергане: опытные предметники, тренеры олимпиадников, преподаватели IELTS, SAT и IT.",
  path: "/teachers",
  keywords: [
    "учителя NGS Фергана",
    "преподаватели школы Новое Поколение",
    "педагогический состав New Generation School",
  ],
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Главная", path: "/" },
  { name: "Преподаватели", path: "/teachers" },
]);

export default function TeachersLayout({ children }) {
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
