import Link from "next/link";
import type { getPublicReleases } from "@/lib/releases";
import { getFrostGuideCopy } from "@/lib/i18n/seo-content";

type Release = Awaited<ReturnType<typeof getPublicReleases>>[number];

type Props = {
  locale?: string;
  releases: Release[];
};

const DATE_LOCALES: Record<string, string> = {
  en: "en-US",
  de: "de-DE",
  fr: "fr-FR",
  it: "it-IT",
  es: "es-ES",
  ru: "ru-RU",
  tr: "tr-TR",
  ko: "ko-KR",
  ja: "ja-JP",
  zh: "zh-CN",
  vi: "vi-VN",
  th: "th-TH",
  id: "id-ID",
  pt: "pt-BR",
  ar: "ar-SA",
};

function safeDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value: Date, locale: string) {
  return value.toLocaleDateString(DATE_LOCALES[locale] || "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function trimNotes(description: string | null | undefined, maxLength: number) {
  const text = (description ?? "").replace(/\r\n/g, "\n").trim();
  if (!text) return "";
  return text.length > maxLength
    ? `${text.slice(0, maxLength).trimEnd()}…`
    : text;
}

export default function FrostGuide({ locale = "en", releases }: Props) {
  const copy = getFrostGuideCopy(locale);
  const changelogReleases = releases.slice(0, 3);
  const latestRelease = releases[0];
  const latestDate =
    safeDate(latestRelease?.release_date) ??
    safeDate(latestRelease?.created_at);

  return (
    <>
      <section id="about" className="frost-guide-section">
        <div className="section-heading">
          <p>{copy.aboutEyebrow}</p>
          <h2>{copy.aboutTitle}</h2>
        </div>

        <div className="frost-guide-card">
          <p>{copy.aboutP1}</p>
          <p>{copy.aboutP2}</p>

          <div className="frost-guide-block">
            <h3>{copy.audienceTitle}</h3>
            <p>{copy.audienceText}</p>
          </div>

          <div className="frost-guide-block">
            <h3>{copy.installTitle}</h3>
            <ol className="frost-guide-steps">
              {copy.installSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="changelog" className="frost-changelog-section">
        <div className="section-heading">
          <p>{copy.changelogEyebrow}</p>
          <h2>{copy.changelogTitle}</h2>
        </div>
        <p className="frost-changelog-lead">{copy.changelogDesc}</p>

        {latestDate ? (
          <p className="frost-changelog-updated">
            {copy.lastUpdated}:{" "}
            <time dateTime={latestDate.toISOString()}>
              {formatDate(latestDate, locale)}
            </time>
          </p>
        ) : null}

        {changelogReleases.length === 0 ? (
          <div className="frost-guide-card">
            <p>{copy.changelogEmpty}</p>
          </div>
        ) : (
          <div className="frost-changelog-list">
            {changelogReleases.map((release, index) => {
              const releasedAt =
                safeDate(release.release_date) ??
                safeDate(release.created_at);
              const notes = trimNotes(
                release.description,
                index === 0 ? 900 : 420
              );

              return (
                <article
                  key={release.id}
                  className="frost-changelog-card"
                >
                  <div className="frost-changelog-head">
                    <div>
                      <span className="release-version">
                        v{release.version}
                      </span>
                      <h3>{release.name}</h3>
                    </div>
                    <span
                      className={`release-status status-${release.status}`}
                    >
                      {release.status}
                    </span>
                  </div>

                  <div className="frost-changelog-meta">
                    {release.architecture ? (
                      <span>{release.architecture}</span>
                    ) : null}
                    {releasedAt ? (
                      <span>
                        {formatDate(releasedAt, locale)}
                      </span>
                    ) : null}
                  </div>

                  {notes ? (
                    <div className="frost-changelog-notes">
                      <strong>{copy.releaseNotes}</strong>
                      <p style={{ whiteSpace: "pre-line" }}>{notes}</p>
                    </div>
                  ) : null}

                  <Link
                    href={`/${locale}/downloads/${encodeURIComponent(release.version)}`}
                    className="text-link"
                  >
                    {copy.viewRelease} →
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
