import { ImageResponse } from "next/og";
import { fetchQuery } from "convex/nextjs";
import { api, type PublicPostDetail, POST_CATEGORIES } from "@/lib/convex";
import fs from "fs";
import path from "path";
import { SITE_NAME } from "@/constants/site";

export const runtime = "nodejs";
export const alt = "Enigma IT — Novosti";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post: PublicPostDetail | null = null;
  try {
    post = await fetchQuery(api.postsPublic.getPublishedBySlug, {
      workspaceSlug: "enigma",
      slug,
    });
  } catch {
    post = null;
  }

  const title = post?.title || "Novosti i uvidi";
  const categoryKey = post?.category;
  const categoryLabel = categoryKey
    ? POST_CATEGORIES[categoryKey]?.label || categoryKey
    : "Uvidi iz prakse";
  const authorName = post?.authorName || SITE_NAME;
  const readingMinutes = post?.readingMinutes
    ? `${post.readingMinutes} min čitanja`
    : null;

  // Učitavanje Inter fonta sa punom podrškom za srpsku latinicu (š, đ, č, ć, ž)
  const fontSemiBoldPath = path.join(
    process.cwd(),
    "public",
    "assets",
    "fonts",
    "inter",
    "Inter-SemiBold.ttf"
  );
  const fontRegularPath = path.join(
    process.cwd(),
    "public",
    "assets",
    "fonts",
    "inter",
    "Inter-Regular.ttf"
  );

  const fontSemiBold = fs.readFileSync(fontSemiBoldPath);
  const fontRegular = fs.readFileSync(fontRegularPath);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070d19",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.24) 0%, rgba(168, 85, 247, 0.14) 40%, rgba(7, 13, 25, 0) 70%)",
          padding: "64px 72px",
          fontFamily: "Inter",
          color: "#f3f7ff",
        }}
      >
        {/* Top bar: Brand + Category */}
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
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                backgroundColor: "#131d31",
                border: "1px solid rgba(88, 196, 255, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#58c4ff",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              E
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "#f3f7ff",
              }}
            >
              {SITE_NAME.toUpperCase()}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "6px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(88, 196, 255, 0.12)",
              border: "1px solid rgba(88, 196, 255, 0.35)",
              color: "#58c4ff",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {categoryLabel}
          </div>
        </div>

        {/* Middle: Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <h1
            style={{
              fontSize: title.length > 55 ? "44px" : "54px",
              lineHeight: 1.18,
              fontWeight: 600,
              color: "#f3f7ff",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            {title}
          </h1>
        </div>

        {/* Bottom bar: Author & Reading time */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(96, 128, 180, 0.28)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontSize: "18px",
                color: "rgba(193, 211, 245, 0.9)",
                fontWeight: 500,
              }}
            >
              {authorName}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "16px",
              color: "rgba(148, 170, 210, 0.75)",
            }}
          >
            {readingMinutes ? <span>{readingMinutes}</span> : null}
            <span>enigmait.rs</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Inter",
          data: fontSemiBold,
          style: "normal",
          weight: 600,
        },
        {
          name: "Inter",
          data: fontRegular,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
