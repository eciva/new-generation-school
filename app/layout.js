import { Inter, Manrope } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import VisitTracker from "@/components/VisitTracker";
import ArchitecturalBackdrop from "@/components/ArchitecturalBackdrop";
import {
  CORE_KEYWORDS,
  SITE_URL,
  buildSchoolGraphJsonLd,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "New Generation School (NGS)",
  title: {
    default:
      "New Generation School (NGS) — Частная школа «Новое Поколение» в Фергане",
    template: "%s | New Generation School (NGS) — Новое Поколение",
  },
  description:
    "Официальный сайт частной школы New Generation School (NGS / НОУ «Новое Поколение» / Yangi Avlod) в Фергане (ул. Мустакиллик, 228). Дошкольное отделение 5–7 лет и 1–11 классы, STEM, IT, олимпиады, IELTS, SAT и поступление в ведущие мировые университеты.",
  keywords: CORE_KEYWORDS,
  authors: [{ name: "New Generation School (НОУ «Новое Поколение»)", url: SITE_URL }],
  creator: "New Generation School",
  publisher: "НОУ «Новое Поколение» (New Generation School)",
  category: "education",
  icons: {
    icon: [
      { url: "/ngs-logo.png", type: "image/png", sizes: "256x256" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/ngs-logo.png", sizes: "256x256", type: "image/png" }],
    shortcut: "/ngs-logo.png",
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title:
      "New Generation School (NGS) — Частная школа «Новое Поколение» в Фергане",
    description:
      "Частная инновационная школа НОУ «Новое Поколение» (NGS / Yangi Avlod) в Фергане: обучение от дошколят до 11 класса, сильные преподаватели, IELTS/SAT и поступление в топовые вузы мира.",
    url: SITE_URL,
    siteName: "New Generation School (NGS) — НОУ «Новое Поколение»",
    locale: "ru_RU",
    alternateLocale: ["uz_UZ", "en_US"],
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "New Generation School (NGS) — Частная школа «Новое Поколение» в Фергане",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "New Generation School (NGS) — Частная школа «Новое Поколение» в Фергане",
    description:
      "Частная школа полного цикла в Фергане: дошкольное отделение — 11 класс, STEM, IT, олимпиадная подготовка и поступление в мировые университеты.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification || yandexVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(yandexVerification ? { yandex: yandexVerification } : {}),
        },
      }
    : {}),
};

const schoolGraphJsonLd = buildSchoolGraphJsonLd();

export default function RootLayout({ children }) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${manrope.variable} scroll-smooth h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schoolGraphJsonLd),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#faf9f6] text-[#332b1f]">
        <ThemeProvider>
          <ArchitecturalBackdrop />
          <VisitTracker />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
