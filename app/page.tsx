import type { Metadata } from "next";
import Link from "next/link";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo";
import GameStoresCarousel from "@/app/components/GameStoresCarousel";
import FrostGuide from "@/app/components/FrostGuide";
import WebsiteStructuredData from "@/app/components/WebsiteStructuredData";
import { GitHubLogo, GitLabLogo } from "@/app/components/RepoLogos";
import { GITHUB_REPO_URL, GITLAB_REPO_URL } from "@/lib/repos";

import {
  getPublicReleases,
} from "@/lib/releases";

import {
  getPublicNews,
} from "@/lib/news";

import {
  getPublicYoutubeVideos,
} from "@/lib/youtube";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Winlator@Frost",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

function formatReleaseDate(
  date: string
) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return date;
  }
  return parsed.toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
}

export default async function Home() {
  const [releases, news, youtubeVideos] =
    await Promise.all([
      getPublicReleases(),
      getPublicNews(),
      getPublicYoutubeVideos(),
    ]);

  const latestRelease =
    releases[0] ?? null;

  const latestNews =
    news.slice(0, 3);

  const faqItems = [
    {
      q: "What is Winlator@Frost?",
      a: "Winlator@Frost is a free, independently maintained Winlator mod based on the official Winlator by brunodev85. It adds features and improvements that the official release does not include, such as extra driver options, built-in game stores and more container customization.",
    },
    {
      q: "How does Winlator@Frost work?",
      a: "Winlator@Frost works as a Windows/PC emulator layer for Android. It runs supported Windows applications and games through a customized Wine environment inside a container, so you can launch them from shortcuts on your phone or tablet.",
    },
    {
      q: "Is Winlator@Frost free?",
      a: "Yes. Winlator@Frost is 100% free, and official downloads are available only through this website.",
    },
    {
      q: "Who developed Winlator@Frost?",
      a: "Winlator@Frost is developed by Tanakorn Phetsuan from Thailand, who has been the solo lead developer since 2024 after his cousin handed the project over to him. The project was originally created by PhryaNik, from its initial release in late 2023 until mid-2024, and Tanakorn has fully maintained it since then.",
    },
    {
      q: "Is Winlator@Frost safe to use?",
      a: "Yes — Winlator@Frost is free from malware and viruses. To stay safe, always download it from this official website only and avoid unofficial APK mirrors.",
    },
    {
      q: "Does Winlator@Frost support all Android devices?",
      a: "Winlator@Frost supports most Android devices, but it is not guaranteed to work on every device. Check the minimum and recommended system requirements above before downloading and installing it.",
    },
    {
      q: "Does Winlator@Frost support all Windows applications?",
      a: "Winlator@Frost supports many Windows applications and games, but not every title is guaranteed to run. Some apps and games need a specific environment or configuration to work properly.",
    },
    {
      q: "How can I install and set up Winlator@Frost?",
      a: "Download the latest Winlator@Frost APK from the Downloads page, open the downloaded file with your installer to install it, then launch the app and follow the first-time setup wizard to finish configuring your container.",
    },
    {
      q: "Where can I report issues for Winlator@Frost?",
      a: "You can get help and report issues by joining our community on Discord, where other users and developers can assist you.",
    },
  ];
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main>
      <WebsiteStructuredData />

      <section className="hero">

        <div className="hero-glow" />

        <div className="hero-content">

          {latestRelease ? (
            <div className="release-badge">
              ✦ {latestRelease.name}{" "}
              v{latestRelease.version} ·{" "}
              {latestRelease.status}
            </div>
          ) : (
            <div className="release-badge">
              ✦ Winlator@Frost · Stay Frosty
            </div>
          )}

          <p className="hero-eyebrow">
            WINDOWS EXPERIENCE · ANDROID
          </p>

          <h1>
            WINLATOR
            <span>@FROST</span>
          </h1>

          <p className="hero-description">
            An advanced customized Winlator experience built for
            performance, flexibility and advanced
            Windows application support on Android.
          </p>

          <div className="hero-actions">

            <Link
              href={
                latestRelease
                  ? `/downloads/${latestRelease.version}`
                  : "/downloads"
              }
              className="button-primary"
            >
              Download Latest
            </Link>

          </div>

          <div className="hero-support">
            <p className="donation-card-title">Support Frost</p>
            <div className="donation-card">
              <p className="donation-card-text">Winlator@Frost is free for everyone. If you would like to help cover hosting and development costs, you can make a voluntary contribution.</p>
              <Link href="/support" className="button-secondary">Learn more about Frost donation</Link>
            </div>
            <div className="hero-source">
              <p className="donation-card-title">SOURCE CODE</p>
              <div className="donation-card">
                <p className="donation-card-text">
                  The source code of the Winlator@Frost project are now available!
                  Please kindly help by contribute to us for help growing this project
                  to have a more better features and provide a lot of useful features
                  to all the users
                </p>
                <div className="source-code-actions">
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary repo-button"
                  >
                    <GitHubLogo className="repo-button-icon" />
                    View on GitHub
                  </a>
                  <a
                    href={GITLAB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary repo-button"
                  >
                    <GitLabLogo className="repo-button-icon repo-button-icon--gitlab" />
                    View on GitLab
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>

      <section className="release-section">

        <div className="section-heading">
          <p>LATEST RELEASE</p>
          <h2>Experience Frost</h2>
        </div>

        {latestRelease ? (
          <div className="release-card">

            <div>
              <span className="release-label">
                {latestRelease.status.toUpperCase()}{" "}
                RELEASE
              </span>

              <h3>
                {latestRelease.name}
              </h3>

              <p>
                {latestRelease.architecture}
                {latestRelease.status
                  ? ` · ${latestRelease.status}`
                  : ""}
                {" · "}
                {formatReleaseDate(
                  latestRelease.release_date
                )}
                {latestRelease.version
                  ? ` · v${latestRelease.version}`
                  : ""}
              </p>

              {latestRelease.description && (
                <div
                  className="release-description-fixed"
                  style={{
                    marginTop: "10px",
                    maxWidth: "600px",
                    lineHeight: "1.7",
                    color: "var(--muted)",
                    whiteSpace: "pre-line",
                    wordBreak: "break-word",
                  }}
                >
                  {latestRelease.description}
                </div>
              )}
            </div>

            <Link
              href={`/downloads/${latestRelease.version}`}
              className="button-primary"
            >
              Download
            </Link>

          </div>
        ) : (
          <div className="release-card">
            <div>
              <span className="release-label">
                NO RELEASE YET
              </span>
              <h3>
                Stay Tuned
              </h3>
              <p>
                No public releases are available at
                the moment.
              </p>
            </div>
            <Link
              href="/downloads"
              className="button-primary"
            >
              View Downloads
            </Link>
          </div>
        )}

      </section>

      <section className="features-section">

  <div className="section-heading">
    <p>WHY NEED TO USE FROST</p>
    <h2>Built Different</h2>
  </div>

  <div className="features-grid">

    <div className="feature-card">
      <div className="feature-icon">⚡</div>

      <h3>Performance</h3>

      <p>
        Optimized components and configurations
        designed for a smooth Windows experience
        on supported Android devices.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">🎮</div>

      <h3>Gaming</h3>

      <p>
        Run supported Windows applications and games
        through a customized Wine environment. There are
        many supported Windows applications and even
        AAA games that are playable in this Winlator mod
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">⚙</div>

      <h3>Customization</h3>

      <p>
        Advanced configuration options give users
        more control over their Windows environment.
      </p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">❄</div>

      <h3>Frost Experience</h3>

      <p>
        A customized Winlator experience with
        additional features and improvements
        that enhance usability and performance.
      </p>
    </div>

    <div className="feature-card feature-card-wide">
      <div className="feature-card-wide-body">
        <div className="feature-card-wide-text">
          <div className="feature-icon">🏪</div>

          <h3>Built-in Game Stores</h3>

          <p>
            Download your favorite games directly inside the emulator are now
            become more easier, just login the game stores of the Steam, Epic,
            GOG and Amazon and you&apos;re ready to play your favorite games
            inside your own games library by just downloading the selected
            games inside your game library and launch it!.
          </p>

          <div className="game-stores-badges">
            <span><img src="/images/stores/steam.svg" alt="Steam logo" className="game-stores-logo" loading="lazy" />STEAM</span>
            <span><img src="/images/stores/epic-games.svg" alt="Epic Games logo" className="game-stores-logo" loading="lazy" />EPIC</span>
            <span><img src="/images/stores/gog.svg" alt="GOG logo" className="game-stores-logo" loading="lazy" />GOG</span>
            <span><img src="/images/stores/amazon-games.svg" alt="Amazon Games logo" className="game-stores-logo" loading="lazy" />AMAZON</span>
          </div>
        </div>

        <GameStoresCarousel />
      </div>
    </div>

  </div>

</section>

<section className="news-section">

  <div className="section-heading news-heading">

    <div>
      <p>LATEST NEWS</p>
      <h2>From Frost</h2>
    </div>

    <Link
      href="/news"
      className="text-link"
    >
      View all news →
    </Link>

  </div>

  {latestNews.length === 0 ? (
    <div
      style={{
        marginTop: "30px",
        padding: "40px",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        background: "var(--card)",
        textAlign: "center",
        color: "var(--muted)",
      }}
    >
      <p
        style={{
          marginBottom: "16px",
          fontWeight: 700,
        }}
      >
        No news yet
      </p>
      <p
        style={{
          marginBottom: "20px",
        }}
      >
        Latest announcements and development
        updates will appear here.
      </p>
      <Link
        href="/news"
        className="button-secondary"
        style={{
          width: "fit-content",
          margin: "0 auto",
        }}
      >
        Go to News
      </Link>
    </div>
  ) : (
    <div className="news-grid">

      {latestNews.map((article) => (
        <article
          key={article.id}
          className="news-card"
        >

          <div className="news-image" style={article.image_url ? { padding: 0, overflow: "hidden" } as React.CSSProperties : undefined}>
            {article.image_url ? (
              <img src={article.image_url} alt={article.title} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} loading="lazy" />
            ) : (
              (article.category || "NEWS").toUpperCase().slice(0, 12)
            )}
          </div>

          <div className="news-content">

            <span>
              {(article.category || "GENERAL")
                .toUpperCase()}
            </span>

            <h3>
              {article.title}
            </h3>

            <p>
              {article.excerpt ||
                article.content
                  .slice(0, 120)
                  .trim() + "…"}
            </p>

            <Link href={`/news/${article.slug}`}>
              Read article →
            </Link>

          </div>

        </article>
      ))}

    </div>
  )}

</section>

<section className="youtube-section">

  <div className="section-heading">
    <p>FEATURED VIDEOS</p>
    <h2>See Frost in Action</h2>
  </div>

  {youtubeVideos.length === 0 ? (
    <div className="youtube-empty">
      <p>No Winlator@Frost videos yet.</p>
      <span>The latest videos from our YouTube channel will appear here automatically.</span>
    </div>
  ) : (
    <div className="youtube-grid">
      {youtubeVideos.map((video) => (
        <div key={video.id} className="youtube-card">
          <div className="youtube-embed">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <h3>{video.title}</h3>
        </div>
      ))}
    </div>
  )}

  {youtubeVideos.length > 0 && (
    <div className="youtube-more">
      <Link href="/videos" className="button-secondary">
        Show more videos →
      </Link>
    </div>
  )}

</section>

<section className="sysreq-section">

  <div className="section-heading">
    <p>SYSTEM REQUIREMENTS</p>
    <h2>Winlator@Frost System Requirements</h2>
  </div>

  <div className="sysreq-grid">

    <div className="sysreq-card">
      <h3>Minimum requirements:</h3>
      <ul>
        <li><strong>Android:</strong> 8.0</li>
        <li><strong>Architecture:</strong> At least armeabi-v7a are supported, x86 are not supported</li>
        <li><strong>DPI:</strong> nodpi</li>
        <li><strong>RAM:</strong> 3 GB/4 GB</li>
        <li><strong>CPU:</strong> Snapdragon 4xx, 4 Gen 1 until 4 Gen 5 or 6xx series are a minimum, for other than Snapdragon chipset are still compatible (if MediaTek, Helio P and G series and Dimensity 6000 series are a minimum)</li>
        <li><strong>GPU:</strong> Adreno 6xx are a very minimum for the Snapdragon chipset, for other GPUs than Adreno are still compatible using VirGL</li>
      </ul>
    </div>

    <div className="sysreq-card sysreq-card-recommended">
      <h3>Recommended requirements:</h3>
      <ul>
        <li><strong>Android:</strong> 12.0 and above</li>
        <li><strong>Architecture:</strong> Arm64-v8a</li>
        <li><strong>DPI:</strong> nodpi</li>
        <li><strong>RAM:</strong> 6 GB/8 GB or 12 GB and above</li>
        <li><strong>CPU:</strong> Snapdragon 6 Gen 1 until 6 Gen 4, 7 Gen 1 until 7 Gen 4 or 8 Gen 1 until 8 Elite series chipset are recommended, for the other chipset than Snapdragon are still compatible (for MediaTek Dimensity 7000, 8000 and 9000 series are recommended)</li>
        <li><strong>GPU:</strong> Adreno 7xx and 8xx are recommended for Snapdragon chipset, for the other GPUs other than Adreno are still compatible to use VirGL and the Vortek are also supported in partial of Mali device</li>
      </ul>
    </div>

  </div>

</section>

<FrostGuide locale="en" releases={releases} />

<section className="faq-section">
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
  />

  <div className="section-heading">
    <p>FAQ</p>
    <h2>About Winlator@Frost</h2>
  </div>

  <div className="faq-grid">
    {faqItems.map((item, index) => (
      <details key={item.q} className="faq-card" open={index === 0}>
        <summary>{item.q}</summary>
        <p>{item.a}</p>
      </details>
    ))}
  </div>

</section>

 <section className="cta-section">

  <div className="cta-card">

    <p>READY TO EXPERIENCE FROST?</p>

    <h2>
      Take Windows emulator with you
    </h2>

    <p className="cta-subtitle">
      at anytime, anywhere, on your Android device.
      All of Windows applications and games are
      now in your pocket.
    </p>

    <p>
      Download the latest Winlator@Frost
      release and explore the Frost experience.
    </p>

    <Link
      href={
        latestRelease
          ? `/downloads/${latestRelease.version}`
          : "/downloads"
      }
      className="button-primary"
    >
      Download Winlator@Frost
    </Link>

  </div>

</section>

    </main>
  );
}
