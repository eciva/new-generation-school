import {
  API_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

async function fetchArticle(id) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${API_URL}/news/${encodeURIComponent(id)}`, {
      signal: controller.signal,
      next: { revalidate: 120 },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || json || null;
  } catch {
    return null;
  }
}

function resolveCoverUrl(coverImage) {
  if (!coverImage) return null;
  if (coverImage.startsWith("http://") || coverImage.startsWith("https://")) {
    return coverImage;
  }
  const backendBase = API_URL.replace(/\/api\/?$/, "");
  return `${backendBase}${coverImage.startsWith("/") ? "" : "/"}${coverImage}`;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = await fetchArticle(id);
  const title = article?.title || "Новость школы";
  const rawDesc =
    article?.excerpt ||
    (typeof article?.content === "string"
      ? article.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160)
      : "") ||
    "Новости и события частной школы New Generation School (NGS / «Новое Поколение») в Фергане.";
  const cover = resolveCoverUrl(article?.coverImage);

  return buildPageMetadata({
    title,
    description: rawDesc,
    path: `/news/${id}`,
    type: "article",
    publishedTime: article?.createdAt,
    images: cover ? [{ url: cover, alt: title }] : undefined,
  });
}

export default async function NewsArticleLayout({ children, params }) {
  const { id } = await params;
  const article = await fetchArticle(id);
  const title = article?.title || "Новость школы";
  const cover = resolveCoverUrl(article?.coverImage) || `${SITE_URL}/opengraph-image`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "Новости", path: "/news" },
    { name: title, path: `/news/${id}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    image: [cover],
    datePublished: article?.createdAt || undefined,
    dateModified: article?.updatedAt || article?.createdAt || undefined,
    author: {
      "@type": "Organization",
      name: "New Generation School (НОУ «Новое Поколение»)",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "New Generation School",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/ngs-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/news/${id}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {children}
    </>
  );
}
