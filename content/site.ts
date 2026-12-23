import type { Metadata } from "next";
import { profile } from "./profile";

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const configuredSiteUrl = process.env.SITE_URL?.trim()
  || (vercelProductionHost ? `https://${vercelProductionHost}` : undefined);

function resolveSiteOrigin(value: string | undefined) {
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("SITE_URL must use HTTP or HTTPS.");
  }
  return new URL(url.origin);
}

export const productionUrl = resolveSiteOrigin(configuredSiteUrl);

const portfolioImage = {
  url: "/images/social-card.jpg",
  width: 1200,
  height: 630,
  alt: "Abdul Haadi Qureshi’s portfolio",
};

export function pageMetadata(title: string, description: string, path: string, sharedImage = portfolioImage): Metadata {
  const sharingTitle = path === "/" ? `${profile.name} | ${title}` : `${title} | ${profile.name}`;
  return {
    title: { absolute: sharingTitle },
    description,
    ...(productionUrl && {
      metadataBase: productionUrl,
      alternates: { canonical: path },
      openGraph: {
        title: sharingTitle,
        description,
        url: path,
        siteName: profile.name,
        locale: "en",
        type: "website",
        images: [sharedImage],
      },
      twitter: { card: "summary_large_image", title: sharingTitle, description, images: [sharedImage] },
    }),
  };
}

export const homeMetadata = pageMetadata(
  "Full-Stack Developer & Applied AI",
  "Abdul Haadi Qureshi builds full-stack web products and AI applications, and researches computer vision at MUST in Mirpur, Pakistan.",
  "/",
);
