import { categoryHref } from "./navigation.js";

/**
 * Pure API-backed entertainment ordering & section grouping for btimes.
 * Surfaces entertainment/culture/lifestyle categories first while seamlessly
 * rendering any dynamic categories created in GET /api/news/categories/.
 */
export const ENTERTAINMENT_PRIORITY = [
  "culture",
  "entertainment",
  "binodon",
  "dhallywood",
  "drama",
  "ott",
  "bollywood",
  "hollywood",
  "tollywood",
  "music",
  "celebrity",
  "star",
  "fashion",
  "lifestyle",
  "art-culture",
  "showbiz",
  "film",
  "tv",
  "awards",
  "review",
  "glitz",
];

const PRIORITY_SET = new Set(ENTERTAINMENT_PRIORITY);

export const UTILITY_LINKS = [
  { label: "ভিডিও থিয়েটার", href: "/tube", slug: "tube" },
  { label: "ফটো লুকবুক", href: "/photostory", slug: "photostory" },
  { label: "আজকের খবর", href: "/newstoday", slug: "newstoday" },
  { label: "আর্কাইভ", href: "/archive-calendar", slug: "archive" },
];

export function isEntertainmentSlug(slug) {
  return PRIORITY_SET.has(String(slug || "").toLowerCase());
}

export function sortCategoriesForShowbiz(categories = []) {
  return [...categories].sort((a, b) => {
    const ia = ENTERTAINMENT_PRIORITY.indexOf(String(a.slug || "").toLowerCase());
    const ib = ENTERTAINMENT_PRIORITY.indexOf(String(b.slug || "").toLowerCase());
    const ra = ia === -1 ? 999 : ia;
    const rb = ib === -1 ? 999 : ib;
    if (ra !== rb) return ra - rb;
    return 0;
  });
}

export function sortArticlesEntertainmentFirst(articles = []) {
  const ent = [];
  const other = [];
  for (const a of articles) {
    if (isEntertainmentSlug(a?.category)) ent.push(a);
    else other.push(a);
  }
  return [...ent, ...other];
}

export function buildMenuRows(apiCategories = []) {
  const ordered = sortCategoriesForShowbiz(apiCategories);
  const seen = new Set();
  const dynamic = [];

  for (const cat of ordered) {
    if (!cat?.slug || seen.has(cat.slug)) continue;
    seen.add(cat.slug);
    dynamic.push({
      slug: cat.slug,
      label: cat.name || cat.slug,
      href: categoryHref(cat.slug),
      isShowbiz: isEntertainmentSlug(cat.slug),
    });
  }

  for (const util of UTILITY_LINKS) {
    if (!seen.has(util.slug)) {
      seen.add(util.slug);
      dynamic.push({ ...util, isShowbiz: true });
    }
  }

  return {
    primary: dynamic.slice(0, 9),
    secondary: dynamic.slice(9),
    all: dynamic,
  };
}

export function groupArticlesByCategory(articles = []) {
  const map = new Map();
  for (const article of articles) {
    const slug = article?.category;
    if (!slug) continue;
    if (!map.has(slug)) map.set(slug, []);
    map.get(slug).push(article);
  }
  return map;
}
