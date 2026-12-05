import { cache } from "react";
import { normalizeArticle, decodeSegment } from "./news-format.js";
import {
  filterEntertainmentArticles,
  filterEntertainmentCategories,
  isEntertainmentCategory,
} from "./sections.js";
import {
  DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD,
  findDemoArticleBySlug,
  mergeArticlesWithDemo,
  mergeCategoriesWithDemo,
  mergeCategoryArticlesWithDemo,
} from "./demo-entertainment.js";

export const API_BASE = (
  process.env.NEWS_API_BASE_URL ||
  "https://newspaper.167.86.79.144.sslip.io"
).replace(/\/+$/, "");

export const TENANT_SLUG = process.env.NEWS_TENANT_SLUG || "btimes";

export async function newsRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}/api/news/${path}`, {
    ...options,
    headers: { "X-Tenant-Slug": TENANT_SLUG, ...options.headers },
    cache: "no-store",
    signal: options.signal || AbortSignal.timeout(12000),
  });
  if (!response.ok) {
    const error = new Error(`News request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

async function list(path) {
  let data = await newsRequest(path);
  const rows = Array.isArray(data) ? data : data.results || [];
  const visited = new Set();
  while (data.next && !visited.has(data.next)) {
    visited.add(data.next);
    const next = new URL(data.next, API_BASE);
    if (next.origin !== new URL(API_BASE).origin || !next.pathname.startsWith("/api/news/")) break;
    data = await newsRequest(next.pathname.slice("/api/news/".length) + next.search);
    rows.push(...(Array.isArray(data) ? data : data.results || []));
  }
  return rows;
}

export const getNewsDataset = cache(async () => {
  const results = await Promise.allSettled([list("categories/"), list("articles/")]);
  const hasError = results.some((r) => r.status === "rejected");

  const rawCategories =
    results[0].status === "fulfilled"
      ? results[0].value.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          subcategories: [],
        }))
      : [];
  const realCategories = filterEntertainmentCategories(rawCategories);

  const rawArticles =
    results[1].status === "fulfilled"
      ? results[1].value
          .filter((a) => !a.status || a.status === "PUBLISHED")
          .map(normalizeArticle)
          .sort((a, b) => new Date(b.publishedISO) - new Date(a.publishedISO))
      : [];
  const realArticles = filterEntertainmentArticles(rawArticles);

  // Never inject demo fallback on real backend error (5xx / network failure).
  // When backend succeeds, seamlessly blend schema-matched entertainment demos
  // that auto-delete per-category (>= 3 real articles) and globally (>= 12 real
  // articles / >= 4 real entertainment categories).
  const categories = hasError
    ? realCategories
    : filterEntertainmentCategories(mergeCategoriesWithDemo(realCategories));
  const articles = hasError
    ? realArticles
    : mergeArticlesWithDemo(realArticles, categories);

  return {
    categories,
    articles,
    realCategoryCount: realCategories.length,
    realArticleCount: realArticles.length,
    usingDemoFallback:
      !hasError &&
      (categories.some((c) => c.isDemo) || articles.some((a) => a.isDemo)),
    dateLabel: new Date().toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      dateStyle: "full",
    }),
    error: hasError,
  };
});

export const getArticle = cache(async (slug) => {
  const decoded = decodeSegment(slug);
  try {
    return {
      article: normalizeArticle(
        await newsRequest(`articles/${encodeURIComponent(decoded)}/`)
      ),
      error: false,
    };
  } catch (error) {
    if (error.status === 404) {
      const demo = findDemoArticleBySlug(decoded);
      if (demo) {
        const dataset = await getNewsDataset();
        if (
          !dataset.error &&
          dataset.realArticleCount < DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD
        ) {
          return { article: demo, error: false, notFound: false };
        }
      }
    }
    return {
      article: null,
      error: error.status !== 404,
      notFound: error.status === 404,
    };
  }
});

export const getCategoryArticles = cache(async (slug, district = "") => {
  if (!isEntertainmentCategory(slug)) {
    return { articles: [], error: false };
  }
  const query = new URLSearchParams({
    category: slug,
    ...(district ? { district } : {}),
  });
  try {
    const rows = await list(`articles/?${query}`);
    const real = filterEntertainmentArticles(
      rows
        .filter((a) => !a.status || a.status === "PUBLISHED")
        .map(normalizeArticle)
    );
    return {
      articles: mergeCategoryArticlesWithDemo(slug, real, 0),
      error: false,
    };
  } catch {
    return { articles: [], error: true };
  }
});
