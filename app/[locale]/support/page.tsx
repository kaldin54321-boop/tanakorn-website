import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/app/components/ShareButtons";
import { GitHubLogo, GitLabLogo } from "@/app/components/RepoLogos";
import { GITHUB_REPO_URL, GITLAB_REPO_URL } from "@/lib/repos";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getStripeTierPrices, stripeTierUsd } from "@/lib/i18n/stripe-prices";
import { locales } from "@/lib/i18n/config";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return createPageMetadata({
    title: dict.support.title,
    description: dict.support.heroDesc,
    path: `/${locale}/support`,
    absoluteTitle: true,
  });
}

const DONATION_LINKS = [
  { href: "https://ko-fi.com/haikalmanheem", label: "Ko-fi", className: "kofi" },
  { href: "https://buymeacoffee.com/haikalmanheem", label: "Buy Me a Coffee", className: "bmc" },
  { href: "https://paypal.me/MUHAMMADINISMAIL", label: "PayPal", className: "paypal" },
] as const;

const DISCORD_URL = "https://discord.com/invite/ZhRXKY5VSE";
const MESA_DOCS_URL = "https://docs.mesa3d.org/drivers/panfrost.html";
const PANVK_DRIVER_URL = "https://github.com/FristOneRR/FristOneRR-Panvk-Driver";

const MALI_GPUS = ["Mali-G610", "Mali-G615", "Mali-G710", "Mali-G720"] as const;
const MALI_WHY_ICONS = ["🧩", "🎮", "📈", "✅"] as const;
const MALI_HELP_ICONS = ["💰", "🤝", "🛠"] as const;

const TIERS = [
  "❄ Frost Supporter",
  "❤ Frost Contributor",
  "🛠 Frost Developer Supporter",
] as const;

type OtherWay = {
  icon: string;
  title: string;
  desc: string;
  href?: string;
  share: boolean;
  starRepos?: boolean;
};

export default async function SupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.dangerModal;
  const s = dict.support;

  const stripePrices = getStripeTierPrices(locale);

  // Tiers are shown in each locale's currency; the payment links are
  // unchanged and Stripe/PayPal handle the checkout.
  const stripeTiers = [
    {
      name: s.stripeTier1Name,
      amount: stripePrices[0],
      usd: stripeTierUsd[0],
      desc: s.stripeTier1Desc,
      href: "https://buy.stripe.com/test_bJe7sF0rr8ED3lqgcv5Ne03",
      paypalHref: "https://www.paypal.com/ncp/payment/VE6RFA4TJ8E66",
      popular: false,
    },
    {
      name: s.stripeTier2Name,
      amount: stripePrices[1],
      usd: stripeTierUsd[1],
      desc: s.stripeTier2Desc,
      href: "https://buy.stripe.com/test_3cI00d6PP1cbf486BV5Ne02",
      paypalHref: "https://www.paypal.com/ncp/payment/RJ7YPZ4LSYXHW",
      popular: true,
    },
    {
      name: s.stripeTier3Name,
      amount: stripePrices[2],
      usd: stripeTierUsd[2],
      desc: s.stripeTier3Desc,
      href: "https://buy.stripe.com/test_8x28wJ3DDdYX9JOe4n5Ne01",
      paypalHref: "https://www.paypal.com/ncp/payment/QTWUA8D7GMBTA",
      popular: false,
    },
  ] as const;

  const whyCards = [
    { icon: "🌐", title: s.why1T, desc: s.why1D },
    { icon: "🔨", title: s.why2T, desc: s.why2D },
    { icon: "🤖", title: s.why3T, desc: s.why3D },
    { icon: "🧪", title: s.why4T, desc: s.why4D },
    { icon: "🤝", title: s.why5T, desc: s.why5D },
  ];

  const whereItems = [
    { icon: "🌐", title: s.where1T, desc: s.where1D },
    { icon: "🔨", title: s.where2T, desc: s.where2D },
    { icon: "🤖", title: s.where3T, desc: s.where3D },
    { icon: "🧪", title: s.where4T, desc: s.where4D },
    { icon: "🔧", title: s.where5T, desc: s.where5D },
    { icon: "🤝", title: s.where6T, desc: s.where6D },
  ];

  const costRows = [
    { label: s.cost1L, amount: s.cost1A },
    { label: s.cost2L, amount: s.cost2A },
    { label: s.cost3L, amount: s.cost3A },
    { label: s.cost4L, amount: s.cost4A },
  ];

  const buildGroups = [
    { icon: "🧊", title: s.build1T, items: s.build1Items },
    { icon: "🌐", title: s.build2T, items: s.build2Items },
    { icon: "🧪", title: s.build3T, items: s.build3Items },
  ];

  const methodDescs = [s.mKofiD, s.mBmcD, s.mPpD];

  const supporters = [
    { name: "NewTheLife", amount: s.wallAmt1, tier: TIERS[2] },
    { name: "Shigarui", amount: s.wallAmt2, tier: TIERS[2] },
  ];

  const otherWays: OtherWay[] = [
    { icon: "⭐", title: s.o1T, desc: s.o1D, href: undefined, share: false, starRepos: true },
    { icon: "🐛", title: s.o2T, desc: s.o2D, href: DISCORD_URL, share: false },
    { icon: "📖", title: s.o3T, desc: s.o3D, href: undefined, share: false },
    { icon: "📢", title: s.o4T, desc: s.o4D, href: undefined, share: true },
    { icon: "💻", title: s.o5T, desc: s.o5D, href: undefined, share: false },
    { icon: "🧪", title: s.o6T, desc: s.o6D, href: `/${locale}/downloads`, share: false },
  ];

  const faqs = [
    { q: s.f1Q, a: s.f1A },
    { q: s.f2Q, a: s.f2A },
    { q: s.f3Q, a: s.f3A },
    { q: s.f4Q, a: s.f4A },
    { q: s.f5Q, a: s.f5A },
    { q: s.f6Q, a: s.f6A },
  ];

  return (
    <main className="support-page">
      {/* 1 — Hero */}
      <section className="support-hero">
        <p className="frost-danger-eyebrow">{t.eyebrow}</p>
        <h1>{s.title} ❄</h1>
        <p className="support-tagline">{s.heroTag}</p>
        <p>{s.heroDesc}</p>
        <div className="support-hero-actions">
          <a href="#roadmap" className="button-secondary">{s.viewDev}</a>
        </div>
        <p className="support-freenote">{s.alwaysFree}</p>
      </section>

      {/* Stripe support — styled after the G-Helper support page */}
      <section className="stripe-support" aria-label={s.stripeAria}>
        <div className="stripe-support-heading">
          <h2>{s.stripeTitle}</h2>
          <p className="stripe-support-lead">{s.stripeLead}</p>
        </div>
        <div className="stripe-tier-grid">
          {stripeTiers.map((tier) => (
            <div
              key={tier.name}
              className={`stripe-tier-card${tier.popular ? " stripe-tier-card--popular" : ""}`}
            >
              {tier.popular ? <span className="stripe-tier-badge">{s.stripePopular}</span> : null}
              <span className="stripe-tier-heart" aria-hidden>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21s-7-4.35-9.5-8.5C.5 9 2.5 5 6.5 5c2 0 3.5 1 4.5 2.5C12 6 13.5 5 15.5 5c4 0 6 4 4 7.5C19 16.65 12 21 12 21z" />
                </svg>
              </span>
              <h3 className="stripe-tier-name">{tier.name}</h3>
              <p className="stripe-tier-amount">
                <span>{tier.amount}</span>
                {tier.usd !== tier.amount ? (
                  <span className="stripe-tier-usd">{tier.usd}</span>
                ) : null}
              </p>
              <p className="stripe-tier-desc">{tier.desc}</p>
              <div className="stripe-tier-actions">
                <a
                  href={tier.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`stripe-tier-btn${tier.popular ? " stripe-tier-btn--primary" : ""}`}
                >
                  {s.stripeCta}
                </a>
                <a
                  href={tier.paypalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stripe-tier-btn stripe-tier-btn--paypal"
                >
                  {s.stripePayPalCta}
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="stripe-extras">
          <p className="stripe-extras-label">{s.stripeOther}</p>
          <a href="#methods" className="stripe-extra-btn">
            Ko-fi · PayPal · Buy Me a Coffee <span aria-hidden>→</span>
          </a>
        </div>
      </section>

      {/* Status dashboard */}
      <section className="status-panel" aria-label={s.statusTitle}>
        <p className="status-panel-title">{s.statusTitle}</p>
        <p className="status-panel-active"><span className="status-dot" aria-hidden />{s.statusActive}</p>
        <div className="status-rows">
          <div><span>{s.statusWebsite}</span><span><span className="status-dot" aria-hidden />{s.statusOperational}</span></div>
          <div><span>{s.statusBuilds}</span><span><span className="status-dot" aria-hidden />{s.statusActive}</span></div>
          <div><span>{s.statusDev}</span><span><span className="status-dot" aria-hidden />{s.statusActive}</span></div>
        </div>
      </section>

      {/* Mali GPU announcement */}
      <section className="mali-announce" aria-label={s.mali.annTitle}>
        <div className="mali-announce-main">
          <p className="mali-announce-badge">
            <span className="status-dot" aria-hidden />
            {s.mali.annBadge}
          </p>
          <p className="mali-announce-kicker">{s.mali.annTitle}</p>
          <h2>{s.mali.annHeading}</h2>
          <p>{s.mali.annDesc}</p>
          <p className="mali-announce-note">{s.mali.annNote}</p>
        </div>
        <a href="#mali" className="button-secondary">{s.mali.annCta} →</a>
      </section>

      {/* 2 — Why */}
      <section className="support-section">
        <div className="section-heading">
          <h2>{s.whyTitle}</h2>
        </div>
        <p className="support-lead">{s.whyDesc}</p>
        <div className="features-grid">
          {whyCards.map((card) => (
            <div key={card.title} className="feature-card">
              <div className="feature-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 — Where */}
      <section className="support-section">
        <div className="section-heading">
          <h2>{s.whereTitle}</h2>
        </div>
        <div className="support-card">
          <ul className="support-costs">
            {whereItems.map((item) => (
              <li key={item.title}>
                <span aria-hidden>{item.icon}</span>
                <span><strong>{item.title}</strong><br />{item.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 — Cost tracker */}
      <section className="support-section">
        <div className="section-heading">
          <h2>{s.costsTitle}</h2>
        </div>
        <p className="support-lead">{s.costsSub}</p>
        <div className="support-card">
          <div className="cost-table">
            {costRows.map((row) => (
              <div key={row.label} className="cost-row">
                <span>{row.label}</span>
                <span>{row.amount}</span>
              </div>
            ))}
            <div className="cost-row cost-row--total">
              <span>{s.costTotalL}</span>
              <span>{s.costTotalA}</span>
            </div>
          </div>
          <p className="cost-note">{s.costsNote}</p>
        </div>
      </section>

      {/* 5 — What support builds */}
      <section id="builds" className="support-section">
        <div className="section-heading">
          <h2>{s.buildTitle}</h2>
        </div>
        <div className="features-grid features-grid--3">
          {buildGroups.map((group) => (
            <div key={group.title} className="feature-card">
              <div className="feature-icon">{group.icon}</div>
              <h3>{group.title}</h3>
              <ul className="support-ticks">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Mali GPU Development Initiative */}
      <section id="mali" className="support-section mali-initiative">
        <div className="section-heading">
          <p className="frost-danger-eyebrow">{s.mali.eyebrow}</p>
          <h2>❄ {s.mali.title}</h2>
          <p className="mali-sub">{s.mali.sub}</p>
        </div>

        <div className="support-card mali-intro">
          <p className="transparency-text">{s.mali.p1}</p>
          <p className="transparency-text">{s.mali.p2}</p>
          <p className="transparency-text">{s.mali.p3}</p>
        </div>

        <div className="mali-block">
          <p className="mali-label">{s.mali.targetsLabel}</p>
          <div className="mali-gpu-grid">
            {MALI_GPUS.map((gpu) => (
              <div key={gpu} className="mali-gpu-card">
                <span className="mali-gpu-name">{gpu}</span>
                <span className="mali-chip">{s.mali.priorityLabel}</span>
              </div>
            ))}
          </div>
          <div className="support-card mali-other-card">
            <h3>{s.mali.otherTitle}</h3>
            <ul className="support-ticks">
              {s.mali.otherItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="cost-note">{s.mali.caveat}</p>
        </div>

        <div className="mali-block">
          <h3 className="mali-block-title">{s.mali.whyTitle}</h3>
          <div className="features-grid mali-why-grid">
            {s.mali.whyItems.map((item, idx) => (
              <div key={item.title} className="feature-card">
                <div className="feature-icon">{MALI_WHY_ICONS[idx]}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mali-block">
          <h3 className="mali-block-title">{s.mali.helpTitle}</h3>
          <p className="support-lead">{s.mali.helpDesc}</p>
          <div className="features-grid features-grid--3">
            {s.mali.helpItems.map((item, idx) => (
              <div key={item.title} className="feature-card mali-help-card">
                <div className="feature-icon">{MALI_HELP_ICONS[idx]}</div>
                <span className="mali-chip">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mali-actions">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              {s.mali.contactCta} →
            </a>
          </div>
        </div>

        <div className="support-card mali-roadmap-card">
          <h3 className="mali-block-title">◐ {s.mali.roadmapTitle}</h3>
          <ol className="mali-roadmap">
            {s.mali.roadmapSteps.map((step, idx) => (
              <li key={step.title} className="mali-roadmap-step">
                <span className="mali-step-num" aria-hidden>{String(idx + 1).padStart(2, "0")}</span>
                <div className="mali-step-body">
                  <div className="mali-step-head">
                    <strong>{step.title}</strong>
                    {step.status ? <span className="mali-chip">{step.status}</span> : null}
                  </div>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="cost-note">{s.mali.roadmapNote}</p>
        </div>

        <div className="mali-fund-card">
          <p className="mali-fund-eyebrow">{s.mali.fundEyebrow}</p>
          <h3>{s.mali.fundTitle}</h3>
          <p className="mali-fund-desc">{s.mali.fundDesc}</p>
          <div className="mali-fund-grid">
            <div>
              <p className="mali-label">{s.mali.fundListTitle}</p>
              <ul className="support-ticks">
                {s.mali.fundItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mali-fund-target">
              <p className="mali-label">{s.mali.fundTargetLabel}</p>
              <p className="mali-fund-amount">{s.mali.fundTargetValue}</p>
              <p className="cost-note">{s.mali.fundTargetNote}</p>
            </div>
          </div>
          <a href="#methods" className="button-primary">{s.mali.fundCta} →</a>
          <p className="cost-note">{s.mali.fundNote}</p>
        </div>

        <p className="mali-refs">
          {s.mali.refsLabel}:{" "}
          <a href={MESA_DOCS_URL} target="_blank" rel="noopener noreferrer" className="text-link">
            {s.mali.refMesa}
          </a>
          <span aria-hidden> · </span>
          <a href={PANVK_DRIVER_URL} target="_blank" rel="noopener noreferrer" className="text-link">
            {s.mali.refDriver}
          </a>
        </p>
      </section>

      {/* 6 — Roadmap */}
      <section id="roadmap" className="support-section">
        <div className="section-heading">
          <h2>❄ {s.roadTitle}</h2>
        </div>
        <p className="support-lead">{s.roadDesc}</p>
        <div className="sysreq-grid">
          <div className="sysreq-card">
            <h3>✓ {s.roadDoneT}</h3>
            <ul className="roadmap-list">
              {s.roadDoneItems.map((item) => (
                <li key={item}><span aria-hidden>✓</span> {item}</li>
              ))}
            </ul>
          </div>
          <div className="sysreq-card sysreq-card-recommended">
            <h3>◐ {s.roadActiveT}</h3>
            <ul className="roadmap-list">
              {s.roadActiveItems.map((item) => (
                <li key={item}><span aria-hidden>◐</span> {item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="support-card" style={{ marginTop: "16px" }}>
          <h2>○ {s.roadPlanT}</h2>
          <ul className="support-ticks support-ticks--inline">
            {s.roadPlanItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 — Donation methods */}
      <section id="methods" className="support-section">
        <div className="section-heading">
          <h2>❤ {s.methodsTitle}</h2>
        </div>
        <p className="support-lead">{s.methodsDesc}</p>
        <div className="features-grid features-grid--3">
          {DONATION_LINKS.map((link, idx) => (
            <div key={link.label} className="feature-card">
              <div className="feature-icon">{idx === 2 ? "💳" : "☕"}</div>
              <h3>{link.label}</h3>
              <p>{methodDescs[idx]}</p>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
                style={{ marginTop: "12px" }}
              >
                {s.openLink} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 8 — Supporter wall */}
      <section className="support-section">
        <div className="section-heading">
          <h2>❤ {s.wallTitle}</h2>
        </div>
        <p className="support-lead">{s.wallDesc}</p>
        <div className="support-card support-wall">
          <div className="support-wall-list">
            {supporters.map((person) => (
              <div key={person.name} className="support-wall-entry">
                <span className="support-wall-avatar" aria-hidden>❄</span>
                <span className="support-wall-info">
                  <strong>@{person.name}</strong>
                  <span className="support-tier">{person.tier}</span>
                </span>
                <span className="support-wall-amount">{person.amount}</span>
              </div>
            ))}
          </div>
          <div className="support-tiers">
            {TIERS.map((tier) => (
              <span key={tier} className="support-tier">{tier}</span>
            ))}
          </div>
          <p className="cost-note">☑ {s.wallOptin}</p>
        </div>
      </section>

      {/* 9 — Other ways */}
      <section className="support-section">
        <div className="section-heading">
          <h2>{s.otherTitle}</h2>
        </div>
        <p className="support-lead">{s.otherDesc}</p>
        <div className="features-grid features-grid--3">
          {otherWays.map((item) => (
            <div key={item.title} className="feature-card">
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              {item.starRepos ? (
                <div className="repo-star-actions">
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary repo-star-button"
                  >
                    <GitHubLogo className="repo-star-icon" />
                    Star the repo in Github
                  </a>
                  <a
                    href={GITLAB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary repo-star-button"
                  >
                    <GitLabLogo className="repo-star-icon repo-star-icon--gitlab" />
                    Star the repo in Gitlab
                  </a>
                </div>
              ) : item.share ? (
                <ShareButtons
                  url="https://tanakorn-website.onrender.com"
                  title={s.title}
                  text={s.heroTag}
                />
              ) : (
                item.href && (
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-link"
                    style={{ display: "inline-block", marginTop: "10px" }}
                  >
                    {s.openLink} →
                  </a>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 10 — Transparency */}
      <section className="support-section">
        <div className="section-heading">
          <h2>{s.transTitle}</h2>
        </div>
        <div className="support-card">
          <p className="transparency-text">{s.transP1}</p>
          <p className="transparency-text"><strong>{s.transP2}</strong></p>
        </div>
      </section>

      {/* 11 — FAQ */}
      <section className="support-section">
        <div className="section-heading">
          <h2>{s.faqTitle}</h2>
        </div>
        <div className="faq-grid">
          {faqs.map((faq) => (
            <details key={faq.q} className="faq-card">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 12 — Final CTA */}
      <section className="cta-section" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div className="cta-card">
          <h2>{s.finalTitle}</h2>
          <p>{s.finalDesc}</p>
          <p className="cta-subtitle">{s.finalThanks}</p>
          <a href="#methods" className="button-primary">❤ {t.supportCta}</a>
          <div style={{ marginTop: "18px", display: "flex", gap: "18px", justifyContent: "center" }}>
            <Link href={`/${locale}`} className="text-link">{dict.nav.home}</Link>
            <Link href={`/${locale}/downloads`} className="text-link">{dict.nav.downloads}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
