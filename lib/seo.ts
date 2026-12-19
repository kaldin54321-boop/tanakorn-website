import type { Metadata } from "next";
import { defaultLocale, locales } from "@/lib/i18n/config";

export const SITE_URL = "https://winlator-frost.tanakorn-website.workers.dev";
export const SITE_NAME = "Winlator@Frost";
export const HOME_TITLE = "Winlator@Frost – Official Download for Android";
export const HOME_DESCRIPTION =
  "Official Winlator@Frost website: download the latest Winlator@Frost APK for Android, check system requirements, read the changelog, FAQ and Frost news.";

export function truncateDescription(
  value: string | null | undefined,
  fallback: string
) {
  const text = (value ?? "").replace(/\s+/g, " ").trim() || fallback;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}...` : text;
}

export function buildLanguageAlternates(pathWithoutLocale = "") {
  const suffix =
    !pathWithoutLocale || pathWithoutLocale === "/"
      ? ""
      : pathWithoutLocale.startsWith("/")
        ? pathWithoutLocale
        : `/${pathWithoutLocale}`;
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, `${SITE_URL}/${locale}${suffix}`])
  );
  return {
    ...languages,
    "x-default": `${SITE_URL}/${defaultLocale}${suffix}`,
  };
}

function splitLocalizedPath(path: string) {
  const match = path.match(/^\/([^/]+)(\/.*)?$/);
  if (!match) return null;
  const locale = match[1];
  if (!(locales as readonly string[]).includes(locale)) return null;
  return {
    locale,
    suffix: match[2] || "",
  };
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const localized = splitLocalizedPath(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const languages = localized
    ? buildLanguageAlternates(localized.suffix)
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  };
}
