import { ImageResponse } from "next/og";
import { getDictionary } from "@/content/dictionary";
import { isLocale, locales, person } from "@/content/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = person.name;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Share card: name, role and tagline on the dark theme's colours. */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "en");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#131311",
          color: "#ece9e0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, color: "#9a968a" }}>
          <div style={{ width: 64, height: 2, background: "#ff5a2b" }} />
          {t.masthead.role} · {t.masthead.place}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {person.name}
          </div>
          <div style={{ fontSize: 44, color: "#9a968a", maxWidth: 900, lineHeight: 1.25 }}>
            {t.intro.tagline.replaceAll("*", "")}
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#9a968a" }}>gokhankaratas.com</div>
      </div>
    ),
    size,
  );
}
