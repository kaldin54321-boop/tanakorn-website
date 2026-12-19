import type { Metadata } from "next";
import Link from "next/link";

import {
  getPublicNews,
  getPublicNewsArticle,
} from "@/lib/news";
import {
  createPageMetadata,
  truncateDescription,
} from "@/lib/seo";

import { parseNewsContent } from "@/lib/news-helpers";
import ShareButtons from "@/app/components/ShareButtons";

export async function generateStaticParams() {
  // For Cloudflare Pages static export (CF_PAGES=1), pre-generate existing slugs at build time
  // For dynamic runtime (standalone), this is ignored due to force-dynamic
  try {
    const { getPublicNews } = await import("@/lib/news");
    const news = await getPublicNews();
    return news.slice(0, 10).map((a) => ({ slug: a.slug }));
  } catch {
    return [{ slug: "placeholder" }];
  }
}

export const revalidate = 0;
export const dynamic = "force-dynamic";

type NewsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: NewsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicNewsArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return createPageMetadata({
    title: article.title,
    description: truncateDescription(
      article.excerpt,
      `${article.title} - Winlator@Frost news and updates.`
    ),
    path: `/news/${article.slug}`,
    type: "article",
    publishedTime: article.published_at ?? undefined,
    modifiedTime: article.updated_at ?? article.published_at ?? undefined,
  });
}


function formatNewsDate(
  date: string
) {
  const parsedDate =
    new Date(date);


  if (
    Number.isNaN(
      parsedDate.getTime()
    )
  ) {
    return date;
  }


  return parsedDate.toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
}


export default async function NewsArticlePage({
  params,
}: NewsPageProps) {

  // ------------------------------------------
  // Get slug from URL
  // ------------------------------------------

  const {
    slug,
  } = await params;


  // ------------------------------------------
  // Get published news
  // ------------------------------------------

  const news =
    await getPublicNews();


  // ------------------------------------------
  // Find requested article
  // ------------------------------------------

  const article =
    news.find(
      (item) =>
        item.slug === slug
    );


  // ------------------------------------------
  // Article not found
  // ------------------------------------------

  if (!article) {

    return (
      <main className="page-container">

        <section className="downloads-empty">

          <p className="page-eyebrow">
            WINLATOR@FROST
          </p>


          <h1>
            Article Not Found
          </h1>


          <p>
            The requested Winlator@Frost
            news article could not be found.
          </p>


          <Link
            href="/news"
            className="button-primary"
          >
            BACK TO NEWS
          </Link>

        </section>

      </main>
    );
  }


  // ------------------------------------------
  // Article found
  // ------------------------------------------

  return (
    <main className="article-container">

      {/* ====================================== */}
      {/* BACK LINK                              */}
      {/* ====================================== */}

      <Link
        href="/news"
        className="back-link"
      >
        ← Back to News
      </Link>


      {/* ====================================== */}
      {/* ARTICLE HEADER                         */}
      {/* ====================================== */}

      <header className="article-header">

        <div>

          <span>
            {article.category ||
              "GENERAL"}
          </span>


          <small>
            {formatNewsDate(
              article.published_at ||
              article.created_at
            )}
          </small>

        </div>


        <h1>
          {article.title}
        </h1>

        <ShareButtons url={`/news/${article.slug}`} title={article.title} text={article.excerpt || article.title} />

      </header>

      {/* Cover image (optional) */}
      {article.image_url && (
        <div style={{ marginTop: 24, borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)" }}>
          <img src={article.image_url} alt={article.title} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
      )}


      {/* ====================================== */}
      {/* ARTICLE CONTENT                        */}
      {/* ====================================== */}

      <article className="article-body">

        {(() => {
          const blocks = parseNewsContent(article.content);
          return blocks.map((block, idx) => (
            <div key={idx} style={{ marginBottom: block.imageUrl ? 28 : undefined }}>
              {block.text && <p>{block.text}</p>}
              {block.imageUrl && (
                <figure style={{ margin: block.text ? "16px 0 0" : "0", borderRadius: 12, overflow: "hidden", border: "1px solid var(--border)" }}>
                  <img src={block.imageUrl} alt={block.imageAlt || `Image ${idx + 1}`} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
                  {block.imageAlt && <figcaption style={{ padding: "8px 12px", fontSize: 12, color: "var(--muted)", textAlign: "center", background: "rgba(255,255,255,0.02)" }}>{block.imageAlt}</figcaption>}
                </figure>
              )}
            </div>
          ));
        })()}

      </article>


      {/* ====================================== */}
      {/* DONATION                              */}
      {/* ====================================== */}

      <div className="article-donation donation-card">
        <p className="donation-card-title">Support Frost — Help keep it free</p>
        <p className="donation-card-text">Winlator@Frost is free for everyone. If you would like to help cover hosting and development costs, you can make a voluntary contribution.</p>
        <Link href="/support" className="button-secondary">Learn more about Frost donation</Link>
      </div>

      {/* ====================================== */}
      {/* FOOTER ACTION                         */}
      {/* ====================================== */}

      <div
        style={{
          marginTop: "60px",
          paddingTop: "30px",
          borderTop:
            "1px solid var(--border)",
        }}
      >

        <Link
          href="/news"
          className="button-secondary"
        >
          ← BACK TO NEWS
        </Link>

      </div>

    </main>
  );
}