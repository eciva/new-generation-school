import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "New Generation School (NGS) — Частная школа «Новое Поколение» в Фергане";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          color: "#332B1F",
          padding: "56px 68px",
          position: "relative",
          fontFamily: "sans-serif",
          borderTop: "10px solid #981509",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "16px",
                backgroundColor: "#981509",
                color: "#FAF9F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              NGS
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#981509",
                  textTransform: "uppercase",
                }}
              >
                НОУ «НОВОЕ ПОКОЛЕНИЕ» · YANGI AVLOD
              </span>
              <span style={{ fontSize: "18px", color: "#6B6154" }}>
                г. Фергана · ул. Мустакиллик, 228
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "#F3EAD6",
              border: "1px solid #E7E0D2",
              fontSize: "18px",
              fontWeight: 700,
              color: "#332B1F",
            }}
          >
            new-generation-school.uz
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#332B1F",
            }}
          >
            New Generation School
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.35,
              color: "#6B6154",
              maxWidth: "960px",
            }}
          >
            Частная инновационная школа полного цикла в Фергане: дошкольное
            отделение — 11 класс, STEM, IT, IELTS, SAT и поступление в мировые
            вузы.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            borderTop: "2px solid #E7E0D2",
            paddingTop: "28px",
          }}
        >
          {[
            { value: "15+ лет", label: "образовательного опыта" },
            { value: "98%", label: "поступлений в вузы" },
            { value: "1200+", label: "выпускников NGS" },
            { value: "+998 (91) 325-95-65", label: "приемная комиссия" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E7E0D2",
                borderRadius: "14px",
                padding: "16px 20px",
              }}
            >
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#981509",
                }}
              >
                {stat.value}
              </span>
              <span style={{ fontSize: "15px", color: "#6B6154" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
