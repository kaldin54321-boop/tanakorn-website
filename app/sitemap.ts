import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getPublicNews } from "@/lib/news";
import { getPublicReleases } from "@/lib/releases";
import { buildLanguageAlternates, SITE_URL } from "@/lib/seo";

export const revalidate = 0;
export const dynamic = "force-dynamic";

type ChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]["changeFrequency"]
>;

function parseDate(value: unknown): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

function latestDate(dates: Array<Date | null>): Date | undefined {
  const valid = dates.filter((date): date is Date => date !== null);
  if (valid.length === 0) return undefined;
  return new Date(Math.max(...valid.map((date) => date.getTime())));
}

function localizedEntries(
  pathWithoutLocale: string,
  options: {
    lastModified?: Date;
    changeFrequency: ChangeFrequency;
    priority: number;
  }
): MetadataRoute.Sitemap {
  const languages = buildLanguageAlternates(pathWithoutLocale);
  const suffix =
    pathWithoutLocale === ""
      ? ""
      : pathWithoutLocale.startsWith("/")
        ? pathWithoutLocale
        : `/${pathWithoutLocale}`;

  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${suffix}`,
    ...(options.lastModified
      ? { lastModified: options.lastModified }
      : {}),
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [releases, news] = await Promise.all([
    getPublicReleases().catch((error) => {
      console.error("Sitemap: failed to load releases:", error);
      return [];
    }),
    getPublicNews().catch((error) => {
      console.error("Sitemap: failed to load news:", error);
      return [];
    }),
  ]);

  const releaseDates = releases.map((release) =>
    parseDate(release.release_date)
  );
  const releaseCreatedDates = releases.map((release) =>
    parseDate((release as { created_at?: string }).created_at)
  );
  const newsDates = news.map((article) =>
    parseDate(article.published_at || article.created_at)
  );

  const latestReleaseDate = latestDate(releaseDates);
  const latestNewsDate = latestDate(newsDates);
  const latestContentDate = latestDate([
    ...releaseDates,
    ...releaseCreatedDates,
    ...newsDates,
    ...news.map((article) => parseDate(article.updated_at)),
  ]);

  const entries: MetadataRoute.Sitemap = [
    ...localizedEntries("", {
      lastModified: latestContentDate,
      changeFrequency: "weekly",
      priority: 1,
    }),
    ...localizedEntries("/downloads", {
      lastModified: latestReleaseDate ?? latestContentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    }),
    ...localizedEntries("/news", {
      lastModified: latestNewsDate ?? latestContentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...localizedEntries("/videos", {
      lastModified: latestContentDate,
      changeFrequency: "weekly",
      priority: 0.6,
    }),
    ...localizedEntries("/support", {
      lastModified: latestContentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  ];

  const releaseEntries = releases.flatMap((release) => {
    const encodedVersion = encodeURIComponent(release.version);
    const lastModified =
      parseDate(release.release_date) ??
      parseDate((release as { created_at?: string }).created_at) ??
      undefined;
    return localizedEntries(`/downloads/${encodedVersion}`, {
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  const newsEntries = news.flatMap((article) => {
    const encodedSlug = encodeURIComponent(article.slug);
    const lastModified =
      parseDate(article.updated_at) ??
      parseDate(article.published_at || article.created_at) ??
      undefined;
    return localizedEntries(`/news/${encodedSlug}`, {
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  });

  const seen = new Set<string>();
  return [...entries, ...releaseEntries, ...newsEntries].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
