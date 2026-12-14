import type { Metadata } from "next";
import { seoConfig, siteConfig } from "@/lib/seo/config";

const sharedOpenGraph = {
  locale: "lt_LT" as const,
  type: "website" as const,
  siteName: siteConfig.name,
  images: [
    {
      url: seoConfig.ogImage.url,
      alt: seoConfig.ogImage.alt,
    },
  ],
};

const sharedTwitter = {
  card: "summary_large_image" as const,
  images: [seoConfig.ogImage.url],
};

export const rootMetadata: Metadata = {
  title: {
    default: seoConfig.defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: seoConfig.defaultDescription,
  keywords: [...seoConfig.keywords],
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    ...sharedOpenGraph,
    title: seoConfig.openGraph.title,
    description: seoConfig.openGraph.description,
    url: siteConfig.url,
  },
  twitter: {
    ...sharedTwitter,
    title: seoConfig.openGraph.title,
    description: seoConfig.openGraph.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  openGraphTitle,
  openGraphDescription,
  openGraphImage,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  openGraphTitle?: string;
  openGraphDescription?: string;
  openGraphImage?: { url: string; alt: string };
}): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const pageUrl = `${siteConfig.url}${canonicalPath === "/" ? "" : canonicalPath}`;
  const ogTitle = openGraphTitle ?? title;
  const ogDescription = openGraphDescription ?? description;
  const ogImages = openGraphImage
  ? [{ url: openGraphImage.url, alt: openGraphImage.alt }]
  : sharedOpenGraph.images;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      ...sharedOpenGraph,
      title: ogTitle,
      description: ogDescription,
      url: pageUrl,
      images: ogImages,
      type: openGraphImage ? "article" : sharedOpenGraph.type,
    },
    twitter: {
      ...sharedTwitter,
      title: ogTitle,
      description: ogDescription,
      images: openGraphImage ? [openGraphImage.url] : sharedTwitter.images,
    },
  };
}
