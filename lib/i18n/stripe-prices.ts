import type { Locale } from "./config";

// Displayed Stripe tier amounts, converted from the USD tiers ($2 / $5 / $10)
// at the December 2026 reference rate. Every converted amount ends in 0 or 5;
// the original USD amount is shown separately in the UI.
// English and Arabic keep USD, and Chinese keeps CNY, matching the cost table.
export const stripeTierPrices: Record<Locale, readonly [string, string, string]> = {
  en: ["$2", "$5", "$10"],
  de: ["1,85 €", "4,60 €", "9,20 €"],
  fr: ["1,85 €", "4,60 €", "9,20 €"],
  it: ["1,85 €", "4,60 €", "9,20 €"],
  es: ["1,85 €", "4,60 €", "9,20 €"],
  ru: ["₽165", "₽410", "₽825"],
  tr: ["₺100", "₺255", "₺510"],
  ko: ["₩2,655", "₩6,640", "₩13,275"],
  ja: ["¥320", "¥800", "¥1,595"],
  zh: ["¥13.35", "¥33.35", "¥66.70"],
  vi: ["51.700₫", "129.250₫", "258.495₫"],
  th: ["฿67.80", "฿169.55", "฿339.05"],
  id: ["Rp36.745", "Rp91.865", "Rp183.730"],
  pt: ["R$ 11,10", "R$ 27,80", "R$ 55,60"],
  ar: ["$2", "$5", "$10"],
};

export const stripeTierUsd = ["$2", "$5", "$10"] as const;

export function getStripeTierPrices(locale: string): readonly [string, string, string] {
  if (locale in stripeTierPrices) return stripeTierPrices[locale as Locale];
  return stripeTierPrices.en;
}
