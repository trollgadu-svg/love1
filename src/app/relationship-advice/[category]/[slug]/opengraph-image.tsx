import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/modules/relationship/data";

export const alt = "LoveVerse relationship advice article";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

const palette: Record<string, { accent: string; secondary: string; glow: string }> = {
  rose: { accent: "#ff4d8d", secondary: "#fba81f", glow: "rgba(255,77,141,0.28)" },
  gold: { accent: "#fba81f", secondary: "#ff4d8d", glow: "rgba(251,168,31,0.24)" },
  purple: { accent: "#a855f7", secondary: "#ff4d8d", glow: "rgba(168,85,247,0.24)" },
  emerald: { accent: "#34d399", secondary: "#38bdf8", glow: "rgba(52,211,153,0.22)" },
  sky: { accent: "#38bdf8", secondary: "#a855f7", glow: "rgba(56,189,248,0.22)" },
  amber: { accent: "#f59e0b", secondary: "#34d399", glow: "rgba(245,158,11,0.22)" },
};

function titleSize(title: string) {
  if (title.length > 86) return 52;
  if (title.length > 68) return 58;
  return 66;
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const theme = palette[article?.category.color ?? "rose"] ?? palette.rose;

  const title = article?.seo.title ?? "Relationship Advice";
  const description =
    article?.excerpt ??
    "editorially reviewed relationship advice for healthier communication, trust, and lasting connection.";
  const category = article?.category.name ?? "Relationship Advice";
  const author = article?.author.name ?? "LoveVerse Editorial Team";
  const readingTime = article?.readingTime ? `${article.readingTime} min read` : "Expert guide";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#090914",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: `linear-gradient(135deg, #090914 0%, #121224 45%, ${theme.accent} 140%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -170,
            right: -120,
            width: 500,
            height: 500,
            borderRadius: 500,
            background: theme.glow,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: -150,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: "rgba(251,168,31,0.16)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "58px 70px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: 0,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: `linear-gradient(135deg, ${theme.accent}, ${theme.secondary})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                LV
              </div>
              LoveVerse
            </div>
            <div
              style={{
                display: "flex",
                border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: 999,
                padding: "10px 18px",
                color: "#f8fafc",
                fontSize: 22,
                background: "rgba(255,255,255,0.08)",
              }}
            >
              {category}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 980 }}>
            <div
              style={{
                display: "flex",
                width: 96,
                height: 8,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${theme.accent}, ${theme.secondary})`,
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: titleSize(title),
                lineHeight: 1.05,
                fontWeight: 900,
                letterSpacing: 0,
                color: "#fff7fb",
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                maxWidth: 900,
                fontSize: 25,
                lineHeight: 1.35,
                color: "rgba(226,232,240,0.9)",
              }}
            >
              {description}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.72)" }}>
                Written by
              </div>
              <div style={{ display: "flex", fontSize: 27, fontWeight: 800 }}>{author}</div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 23,
                color: "#ffffff",
              }}
            >
              <span style={{ color: theme.accent }}>editorially reviewed</span>
              <span style={{ color: "rgba(255,255,255,0.46)" }}>.</span>
              <span>{readingTime}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
