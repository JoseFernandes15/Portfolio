import { useEffect } from "react";

const SITE_ORIGIN = "https://josefernandes.dev";
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.svg`;

export interface DocumentMetaOptions {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: "website" | "profile";
  ogImage?: string;
}

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function useDocumentMeta({
  title,
  description,
  path,
  noindex = false,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
}: DocumentMetaOptions): void {
  useEffect(() => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;

    document.title = title;
    upsertCanonical(canonicalUrl);
    upsertMeta("name", "description", description);
    upsertMeta(
      "name",
      "robots",
      noindex ? "noindex, nofollow" : "index, follow",
    );

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("name", "twitter:card", "summary_large_image");
  }, [title, description, path, noindex, ogType, ogImage]);
}
