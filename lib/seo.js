export const SITE_URL = "https://www.new-generation-school.uz";
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.new-generation-school.uz/api";

export const SCHOOL_INFO = {
  name: "New Generation School",
  shortName: "NGS",
  legalName: "НОУ «Новое Поколение»",
  uzName: "Yangi Avlod maktabi",
  tagline: "Частная школа «Новое Поколение» в Фергане",
  email: "new_generation_school@mail.ru",
  phones: ["+998-91-325-95-65", "+998-93-041-71-40"],
  streetAddress: "ул. Мустакиллик, 228",
  locality: "Фергана",
  region: "Ферганская область",
  postalCode: "150100",
  country: "UZ",
  geo: {
    latitude: 40.370058,
    longitude: 71.773084,
  },
  logoUrl: `${SITE_URL}/ngs-logo.png`,
  sameAs: [
    "https://www.instagram.com/nou_novoye_pokoleniye/",
    "https://youtube.com/channel/UCEjTS5_xiCZtYDOvW0RETFg",
    "https://schools.emaktab.uz/v2/school?school=1000003044475",
    "https://rating.new-generation-school.uz",
  ],
};

export const BRAND_ALTERNATE_NAMES = [
  "NGS",
  "NGS School",
  "NGS Fergana",
  "NGS Uzbekistan",
  "New Generation School Fergana",
  "New Generation School Uzbekistan",
  "New Generation Fergana",
  "НОУ «Новое Поколение»",
  "НОУ Новое Поколение",
  "Новое Поколение",
  "Школа Новое Поколение",
  "Частная школа Новое Поколение",
  "Школа Новое Поколение Фергана",
  "Школа нового поколения Фергана",
  "НГС",
  "НГС школа",
  "НГС Фергана",
  "Нью Дженерейшн Скул",
  "Нью Генерейшн Скул",
  "Yangi Avlod",
  "Yangi Avlod maktabi",
  "Yangi Avlod Farg'ona",
  "Yangi Avlod xususiy maktabi",
  "NGS Farg'ona",
];

export const CORE_KEYWORDS = [
  // Primary brand (EN / RU / UZ)
  "NGS",
  "NGS school",
  "NGS Fergana",
  "NGS Uzbekistan",
  "New Generation School",
  "New Generation School Fergana",
  "New Generation School Uzbekistan",
  "new-generation-school.uz",
  "Новое Поколение",
  "НОУ Новое Поколение",
  "школа Новое Поколение",
  "частная школа Новое Поколение",
  "Новое Поколение Фергана",
  "школа Новое Поколение Фергана",
  "школа нового поколения",
  "НГС",
  "НГС школа",
  "НГС Фергана",
  "Нью Дженерейшн Скул",
  "Yangi Avlod",
  "Yangi Avlod maktabi",
  "Yangi Avlod Farg'ona",
  "Yangi Avlod xususiy maktabi",
  "NGS Farg'ona",
  // Local commercial & educational intent
  "частная школа Фергана",
  "частная школа в Фергане",
  "лучшая частная школа Фергана",
  "частные школы Ферганы",
  "частная школа Узбекистан",
  "частные школы Узбекистана",
  "xususiy maktab Farg'ona",
  "Farg'ona xususiy maktablari",
  "международная школа Фергана",
  "подготовка к школе Фергана",
  "дошкольное образование Фергана",
  "начальная школа Фергана",
  "IT школа Фергана",
  "олимпиадная школа Фергана",
  "подготовка к IELTS Фергана",
  "подготовка к SAT Фергана",
  "поступление в зарубежные вузы Фергана",
  "школа на улице Мустакиллик 228 Фергана",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  images,
  publishedTime,
}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl =
    canonicalPath === "/" ? SITE_URL : `${SITE_URL}${canonicalPath}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...CORE_KEYWORDS]));
  const ogImages =
    images && images.length > 0
      ? images
      : [
          {
            url: `${SITE_URL}/opengraph-image`,
            width: 1200,
            height: 630,
            alt: `${SCHOOL_INFO.name} (${SCHOOL_INFO.shortName}) — ${SCHOOL_INFO.legalName}`,
          },
        ];

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: "New Generation School (NGS) — НОУ «Новое Поколение»",
      locale: "ru_RU",
      type,
      images: ogImages,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages.map((img) => (typeof img === "string" ? img : img.url)),
    },
  };
}

export function buildSchoolGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "New Generation School",
        alternateName: [
          "NGS",
          "NGS School",
          "Новое Поколение",
          "НОУ «Новое Поколение»",
          "НГС",
          "Yangi Avlod maktabi",
        ],
        description:
          "Официальный сайт частной школы New Generation School (NGS / НОУ «Новое Поколение» / Yangi Avlod) в г. Фергана, Узбекистан.",
        inLanguage: ["ru", "uz", "en"],
        publisher: {
          "@id": `${SITE_URL}/#school`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/news?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": ["School", "EducationalOrganization", "LocalBusiness"],
        "@id": `${SITE_URL}/#school`,
        name: SCHOOL_INFO.name,
        legalName: SCHOOL_INFO.legalName,
        alternateName: BRAND_ALTERNATE_NAMES,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: SCHOOL_INFO.logoUrl,
          width: 256,
          height: 256,
        },
        image: [
          `${SITE_URL}/opengraph-image`,
          SCHOOL_INFO.logoUrl,
          `${SITE_URL}/hero-owl.webp`,
        ],
        description:
          "Частная инновационная школа New Generation School (NGS / НОУ «Новое Поколение» / Yangi Avlod) в Фергане. Полный цикл обучения от дошкольного отделения (5–7 лет) до 11 класса, углубленные STEM и языковые программы, подготовка к олимпиадам, IELTS, SAT и поступлению в ведущие университеты мира.",
        email: SCHOOL_INFO.email,
        telephone: SCHOOL_INFO.phones[0],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SCHOOL_INFO.phones[0],
            contactType: "admissions",
            areaServed: "UZ",
            availableLanguage: ["Russian", "Uzbek", "English"],
          },
          {
            "@type": "ContactPoint",
            telephone: SCHOOL_INFO.phones[1],
            contactType: "customer support",
            areaServed: "UZ",
            availableLanguage: ["Russian", "Uzbek", "English"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: SCHOOL_INFO.streetAddress,
          addressLocality: SCHOOL_INFO.locality,
          addressRegion: SCHOOL_INFO.region,
          postalCode: SCHOOL_INFO.postalCode,
          addressCountry: SCHOOL_INFO.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SCHOOL_INFO.geo.latitude,
          longitude: SCHOOL_INFO.geo.longitude,
        },
        hasMap:
          "https://yandex.uz/maps/org/72235911510/",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "08:00",
            closes: "14:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Фергана" },
          { "@type": "AdministrativeArea", name: "Ферганская область" },
          { "@type": "Country", name: "Узбекистан" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Образовательные программы New Generation School (NGS)",
          itemListElement: [
            {
              "@type": "Course",
              name: "Дошкольное отделение (5–7 лет)",
              description:
                "Комплексная подготовка к школе: чтение, логика, математика, английский язык и социализация.",
            },
            {
              "@type": "Course",
              name: "Начальная школа (1–4 классы)",
              description:
                "Фундаментальная база знаний, развитие мышления, языковая среда и проектная работа.",
            },
            {
              "@type": "Course",
              name: "Средняя школа (5–9 классы)",
              description:
                "Углубленные точные науки, IT и программирование, олимпиадная подготовка и иностранные языки.",
            },
            {
              "@type": "Course",
              name: "Старшая школа (10–11 классы)",
              description:
                "Профильная подготовка к IELTS, SAT, государственным экзаменам и поступлению в топовые университеты мира.",
            },
          ],
        },
        sameAs: SCHOOL_INFO.sameAs,
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Где находится частная школа New Generation School (NGS / Новое Поколение)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Частная школа New Generation School (НОУ «Новое Поколение» / Yangi Avlod) расположена в городе Фергана, по адресу: улица Мустакиллик, дом 228. Приемная работает с понедельника по пятницу с 08:00 до 17:00 и в субботу с 08:00 до 14:00.",
        },
      },
      {
        "@type": "Question",
        name: "С какого возраста и в какие классы принимают в школу NGS (Новое Поколение)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "В New Generation School (NGS) открыт прием в дошкольное отделение (с 5–7 лет), а также с 1 по 11 класс включительно. Заявку на поступление и диагностику можно подать онлайн на сайте в разделе «Подать заявку» или по телефону +998 (91) 325-95-65.",
        },
      },
      {
        "@type": "Question",
        name: "Какие направления и экзамены охватывает обучение в New Generation School?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Школа реализует полный цикл обучения: углубленная математика, физика, IT и программирование, английский язык, подготовка к олимпиадам, международным экзаменам IELTS и SAT, а также системное сопровождение поступления в ведущие университеты мира и Узбекистана.",
        },
      },
      {
        "@type": "Question",
        name: "Как связаться с приемной комиссией школы Новое Поколение в Фергане?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Связаться с приемной комиссией New Generation School (NGS) можно по телефонам +998 (91) 325-95-65 и +998 (93) 041-71-40, по электронной почте new_generation_school@mail.ru или через онлайн-форму на странице https://www.new-generation-school.uz/apply.",
        },
      },
    ],
  };
}
