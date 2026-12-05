import { categoryHref } from "./navigation.js";

/**
 * Pure API-backed entertainment-only filtering & ordering for btimes (বিটাইমস).
 * Strictly excludes all non-entertainment general-news sections (politics,
 * bangladesh, world, business, sports, lifestyle, opinion, tech, districts, etc.)
 * while automatically welcoming any entertainment/showbiz category created in
 * the backend Admin Desk (e.g., বিনোদন, ঢালিউড, টলিউড, বলিউড, হলিউড, ওটিটি,
 * নাটক, সংগীত, তারকা, রিভিউ, ফ্যাশন, অ্যাওয়ার্ড).
 */
export const ENTERTAINMENT_PRIORITY = [
  "culture",
  "entertainment",
  "binodon",
  "dhallywood",
  "tollywood",
  "drama",
  "natok",
  "ott",
  "web-series",
  "bollywood",
  "hollywood",
  "k-world",
  "k-drama",
  "anime",
  "music",
  "song",
  "celebrity",
  "star",
  "stars",
  "taroka",
  "review",
  "reviews",
  "box-office",
  "stage-culture",
  "theater",
  "theatre",
  "stage",
  "art-culture",
  "fashion-glam",
  "fashion",
  "red-carpet",
  "cinema",
  "film",
  "movies",
  "showbiz",
  "glitz",
  "tv",
  "television",
  "awards",
  "trailer",
  "interview",
];

export const NON_ENTERTAINMENT_SLUGS = new Set([
  "bangladesh",
  "national",
  "politics",
  "jela-songbad",
  "country",
  "samagrabangladesh",
  "saradesh",
  "world",
  "international",
  "business",
  "economy",
  "sports",
  "sport",
  "crime",
  "law",
  "law-court",
  "ain-adalot",
  "opinion",
  "editorial",
  "tech",
  "technology",
  "science",
  "lifestyle",
  "health",
  "education",
  "religion",
  "islam",
  "jobs",
  "career",
  "probash",
  "agriculture",
  "environment",
  "capital",
  "dhaka",
  "chattogram",
  "special",
  "latest",
]);

export const NON_ENTERTAINMENT_NAMES = new Set([
  "বাংলাদেশ",
  "জাতীয়",
  "জাতীয়",
  "রাজনীতি",
  "জেলা সংবাদ",
  "সারাদেশ",
  "সারা দেশ",
  "আন্তর্জাতিক",
  "বিশ্ব",
  "অর্থনীতি",
  "বাণিজ্য",
  "ব্যবসা-বাণিজ্য",
  "খেলা",
  "খেলাধুলা",
  "অপরাধ",
  "আইন-আদালত",
  "আইন ও আদালত",
  "মতামত",
  "সম্পাদকীয়",
  "সম্পাদকীয়",
  "প্রযুক্তি",
  "তথ্যপ্রযুক্তি",
  "বিজ্ঞান",
  "জীবনযাপন",
  "লাইফস্টাইল",
  "স্বাস্থ্য",
  "শিক্ষা",
  "ধর্ম",
  "চাকরি",
  "প্রবাস",
  "কৃষি",
  "পরিবেশ",
  "রাজধানী",
  "সর্বশেষ",
]);

const PRIORITY_SET = new Set(ENTERTAINMENT_PRIORITY);

export const UTILITY_LINKS = [
  { label: "সর্বশেষ", href: "/archive", slug: "latest-wire" },
  { label: "ভিডিও থিয়েটার", href: "/tube", slug: "tube" },
  { label: "ফটো লুকবুক", href: "/photostory", slug: "photostory" },
  { label: "আজকের বিনোদন", href: "/newstoday", slug: "newstoday" },
  { label: "আর্কাইভ", href: "/archive-calendar", slug: "archive" },
];

export function isEntertainmentSlug(slug) {
  const s = String(slug || "").trim().toLowerCase();
  if (!s) return false;
  if (NON_ENTERTAINMENT_SLUGS.has(s)) return false;
  return PRIORITY_SET.has(s) || !NON_ENTERTAINMENT_SLUGS.has(s);
}

export function isEntertainmentCategory(categoryOrSlug) {
  if (!categoryOrSlug) return false;
  if (typeof categoryOrSlug === "string") {
    const slug = categoryOrSlug.trim().toLowerCase();
    return Boolean(slug) && !NON_ENTERTAINMENT_SLUGS.has(slug);
  }
  const slug = String(categoryOrSlug.slug || "").trim().toLowerCase();
  const name = String(categoryOrSlug.name || "").trim();
  if (!slug) return false;
  if (NON_ENTERTAINMENT_SLUGS.has(slug)) return false;
  if (name && NON_ENTERTAINMENT_NAMES.has(name)) return false;
  return true;
}

export function filterEntertainmentCategories(categories = []) {
  return sortCategoriesForShowbiz(
    categories.filter((c) => isEntertainmentCategory(c))
  );
}

export function filterEntertainmentArticles(articles = []) {
  return articles.filter((a) =>
    isEntertainmentCategory({
      slug: a?.category,
      name: a?.categoryLabel,
    })
  );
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
  const filtered = filterEntertainmentArticles(articles);
  return [...filtered].sort((a, b) => {
    const ia = ENTERTAINMENT_PRIORITY.indexOf(String(a?.category || "").toLowerCase());
    const ib = ENTERTAINMENT_PRIORITY.indexOf(String(b?.category || "").toLowerCase());
    const ra = ia === -1 ? 999 : ia;
    const rb = ib === -1 ? 999 : ib;
    if (ra !== rb) return ra - rb;
    return new Date(b.publishedISO || 0) - new Date(a.publishedISO || 0);
  });
}

export function buildMenuRows(apiCategories = []) {
  const ordered = filterEntertainmentCategories(apiCategories);
  const seen = new Set();
  const dynamic = [];

  for (const cat of ordered) {
    if (!cat?.slug || seen.has(cat.slug)) continue;
    seen.add(cat.slug);
    dynamic.push({
      slug: cat.slug,
      label: cat.name || cat.slug,
      href: categoryHref(cat.slug),
      isShowbiz: true,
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
  for (const article of filterEntertainmentArticles(articles)) {
    const slug = article?.category;
    if (!slug) continue;
    if (!map.has(slug)) map.set(slug, []);
    map.get(slug).push(article);
  }
  return map;
}
