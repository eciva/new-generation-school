export default function manifest() {
  return {
    name: "New Generation School (NGS) — НОУ «Новое Поколение»",
    short_name: "NGS School",
    description:
      "Официальный сайт частной школы New Generation School (НОУ «Новое Поколение» / Yangi Avlod) в Фергане.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f6",
    theme_color: "#981509",
    lang: "ru",
    icons: [
      {
        src: "/ngs-logo.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
