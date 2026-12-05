import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeArticle,
  plainParagraphs,
  publicationDate,
  safeVideoUrl,
  decodeSegment,
} from "../src/lib/news-format.js";
import {
  getNewsDataset,
  getArticle,
  getCategoryArticles,
} from "../src/lib/news.js";
import { navigationItems, isHomeCategory } from "../src/lib/navigation.js";
import {
  isEntertainmentCategory,
  filterEntertainmentCategories,
  filterEntertainmentArticles,
  buildMenuRows,
} from "../src/lib/sections.js";
import {
  mergeCategoriesWithDemo,
  mergeArticlesWithDemo,
  DEMO_CATEGORY_AUTODELETE_THRESHOLD,
  DEMO_ARTICLE_PER_CATEGORY_AUTODELETE_THRESHOLD,
  DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD,
} from "../src/lib/demo-entertainment.js";

const category = { id: 8, name: "বিনোদন", slug: "culture" };
const nonEntCategory = { id: 3, name: "রাজনীতি", slug: "politics" };
const article = {
  id: 1,
  slug: "নানা-পাটেকর-সংবাদ",
  title: "নানা পাটেকর সংবাদ",
  category,
  status: "PUBLISHED",
  published_at: "2026-11-09T20:00:00Z",
};
const nonEntArticle = {
  id: 99,
  slug: "রাজনীতির-খবর",
  title: "রাজনীতির খবর",
  category: nonEntCategory,
  status: "PUBLISHED",
  published_at: "2026-11-09T20:00:00Z",
};
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

test("publication dates use Bangladesh time at the midnight boundary", () => {
  assert.equal(publicationDate("2026-11-09T20:00:00Z"), "2026-11-10");
  assert.equal(publicationDate("invalid"), "");
});

test("article text removes executable markup and preserves separate paragraphs", () => {
  assert.deepEqual(
    plainParagraphs(
      "<p>প্রথম &amp; দ্বিতীয়</p><script>alert(1)</script><p>শেষ<br>লাইন</p>"
    ),
    ["প্রথম & দ্বিতীয়", "শেষ", "লাইন"]
  );
});

test("normalization preserves real AI and audio output without inventing content", () => {
  const data = normalizeArticle({
    ...article,
    ai_summary: "সারসংক্ষেপ।",
    audio_status: "PENDING",
    audio_file_url: null,
  });
  assert.equal(data.aiSummary, "সারসংক্ষেপ।");
  assert.equal(data.audioStatus, "PENDING");
  assert.equal(data.audioUrl, "");
  assert.deepEqual(data.content, []);
  assert.equal(data.author, "নিজস্ব প্রতিবেদক");
  assert.equal(data.views, null);
});

test("video embeds allow supported YouTube URLs and reject executable or unknown hosts", () => {
  assert.equal(
    safeVideoUrl("https://youtu.be/abc123"),
    "https://www.youtube-nocookie.com/embed/abc123"
  );
  assert.equal(
    safeVideoUrl("https://www.youtube.com/watch?v=abc123"),
    "https://www.youtube-nocookie.com/embed/abc123"
  );
  assert.equal(safeVideoUrl("javascript:alert(1)"), "");
  assert.equal(safeVideoUrl("https://example.com/embed/a"), "");
});

test("generated reel files remain playable while unknown embed URLs stay blocked", () => {
  const url =
    "https://res.cloudinary.com/example/video/upload/v123/article.mp4";
  assert.equal(safeVideoUrl(url), url);
  assert.equal(normalizeArticle({ ...article, video_url: url }).videoUrl, url);
  assert.equal(
    safeVideoUrl("https://example.com/news.webm?version=2"),
    "https://example.com/news.webm?version=2"
  );
  assert.equal(safeVideoUrl("https://example.com/page.html"), "");
});

test("entertainment-only filter strictly excludes all non-entertainment sections", () => {
  const allCats = [
    { slug: "bangladesh", name: "বাংলাদেশ" },
    { slug: "politics", name: "রাজনীতি" },
    { slug: "world", name: "আন্তর্জাতিক" },
    { slug: "business", name: "অর্থনীতি" },
    { slug: "sports", name: "খেলা" },
    { slug: "jela-songbad", name: "জেলা সংবাদ" },
    { slug: "tech", name: "প্রযুক্তি" },
    { slug: "opinion", name: "মতামত" },
    { slug: "lifestyle", name: "জীবনযাপন" },
    { slug: "latest", name: "সর্বশেষ" },
    { slug: "culture", name: "বিনোদন" },
    { slug: "dhallywood", name: "ঢালিউড" },
    { slug: "ott", name: "ওটিটি" },
  ];
  const filtered = filterEntertainmentCategories(allCats);
  assert.deepEqual(
    filtered.map((c) => c.slug),
    ["culture", "dhallywood", "ott"]
  );
  assert.equal(isEntertainmentCategory("politics"), false);
  assert.equal(isEntertainmentCategory("bangladesh"), false);
  assert.equal(isEntertainmentCategory("lifestyle"), false);
  assert.equal(isEntertainmentCategory("culture"), true);
  assert.equal(isEntertainmentCategory({ slug: "custom-show", name: "কে-ড্রামা" }), true);

  const menu = buildMenuRows(allCats);
  assert.ok(
    !menu.all.some((item) =>
      ["bangladesh", "politics", "sports", "lifestyle", "jela-songbad"].includes(item.slug)
    )
  );
});

test("demo categories and articles auto-delete as real backend content is added", () => {
  // 1 real category -> fills entertainment showcase categories
  const partialCats = mergeCategoriesWithDemo([{ slug: "culture", name: "বিনোদন" }]);
  assert.ok(partialCats.length >= 8);
  assert.equal(partialCats[0].slug, "culture");

  // >= 4 real entertainment categories -> ALL demo categories auto-delete
  const fourRealCats = [
    { slug: "culture", name: "বিনোদন" },
    { slug: "dhallywood", name: "ঢালিউড" },
    { slug: "ott", name: "ওটিটি" },
    { slug: "music", name: "সংগীত" },
  ];
  assert.equal(fourRealCats.length, DEMO_CATEGORY_AUTODELETE_THRESHOLD);
  const replacedCats = mergeCategoriesWithDemo(fourRealCats);
  assert.equal(replacedCats.length, 4);
  assert.ok(replacedCats.every((c) => !c.isDemo));

  // Per-category auto-delete: >= 3 real articles in 'dhallywood' deletes all 'dhallywood' demos
  const threeDhallywood = Array.from(
    { length: DEMO_ARTICLE_PER_CATEGORY_AUTODELETE_THRESHOLD },
    (_, i) => ({ id: `real-dh-${i}`, category: "dhallywood", title: `Real ${i}` })
  );
  const perCatMerged = mergeArticlesWithDemo(threeDhallywood, partialCats);
  assert.equal(
    perCatMerged.filter((a) => a.category === "dhallywood" && a.isDemo).length,
    0
  );
  assert.equal(
    perCatMerged.filter((a) => a.category === "dhallywood" && !a.isDemo).length,
    3
  );

  // Global auto-delete: >= 12 real articles deletes 100% of ALL demo articles
  const twelveReal = Array.from(
    { length: DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD },
    (_, i) => ({ id: `real-${i}`, category: "culture", title: `Real ${i}` })
  );
  const fullyReplaced = mergeArticlesWithDemo(twelveReal, partialCats);
  assert.equal(fullyReplaced.length, 12);
  assert.ok(fullyReplaced.every((a) => !a.isDemo));
});

test("saved menu categories use the right pages without duplicate utility links", () => {
  const categories = [
    { slug: "culture", name: "বিনোদন" },
    { slug: "photostory", name: "ছবি" },
    { slug: "tube", name: "ভিডিও" },
    { slug: "newstoday", name: "আজকের বিনোদন" },
    { slug: "archive", name: "আর্কাইভ" },
  ];
  const items = navigationItems(categories);
  assert.deepEqual(
    items.map((i) => i.href),
    ["/category/culture", "/photostory", "/tube", "/newstoday", "/archive-calendar"]
  );
  assert.equal(new Set(items.map((i) => i.href)).size, categories.length);
  assert.deepEqual(navigationItems([]), []);
  assert.deepEqual(
    categories.filter((c) => isHomeCategory(c.slug)).map((c) => c.slug),
    ["culture"]
  );
});

test("category lookups only serve entertainment categories", async (t) => {
  let requested = "";
  t.mock.method(globalThis, "fetch", async (url) => {
    requested = url;
    return json([article, nonEntArticle]);
  });
  const blocked = await getCategoryArticles("politics");
  assert.deepEqual(blocked.articles, []);
  assert.equal(requested, "");

  const ent = await getCategoryArticles("culture");
  const url = new URL(requested);
  assert.equal(url.searchParams.get("category"), "culture");
  assert.equal(ent.articles[0].category, "culture");
  assert.equal(ent.articles[0].id, article.slug);
  assert.equal(ent.error, false);
});

test("Bangla route segments work in decoded and encoded forms", () => {
  assert.equal(decodeSegment(encodeURIComponent(article.slug)), article.slug);
  assert.equal(decodeSegment(article.slug), article.slug);
  assert.equal(decodeSegment("100%"), "100%");
});

test("dataset follows pagination, puts real backend articles first, and blends auto-deleting demo showcase", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, options });
    if (url.includes("/categories/")) return json([category, nonEntCategory]);
    if (url.includes("page=2"))
      return json({
        results: [
          { ...article, id: 2, slug: "draft", status: "DRAFT" },
          nonEntArticle,
        ],
        next: null,
      });
    return json({
      results: [article],
      next: "https://newspaper.167.86.79.144.sslip.io/api/news/articles/?page=2",
    });
  });
  const data = await getNewsDataset();
  assert.equal(data.error, false);
  assert.equal(data.realArticleCount, 1);
  assert.equal(data.realCategoryCount, 1);
  assert.equal(data.articles[0].id, article.slug);
  assert.ok(!data.articles[0].isDemo);
  assert.ok(data.articles.length > 1);
  assert.equal(data.categories[0].slug, "culture");
  assert.ok(data.categories.every((c) => isEntertainmentCategory(c)));
  assert.equal(requests.length, 3);
  assert.ok(
    requests.every(
      ({ options }) =>
        options.headers["X-Tenant-Slug"] ===
        (process.env.NEWS_TENANT_SLUG || "btimes")
    )
  );
  assert.equal(
    filterEntertainmentArticles([
      normalizeArticle(article),
      normalizeArticle(nonEntArticle),
    ]).length,
    1
  );
});

test("failed news requests produce an error state with no demo fallback", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    json({ detail: "unavailable" }, 503)
  );
  const data = await getNewsDataset();
  assert.equal(data.error, true);
  assert.deepEqual(data.articles, []);
  assert.deepEqual(data.categories, []);
});

test("detail lookups encode a Bangla slug exactly once and distinguish missing from failed", async (t) => {
  let requested = "";
  t.mock.method(globalThis, "fetch", async (url) => {
    requested = url;
    return json(article);
  });
  const data = await getArticle(encodeURIComponent(article.slug));
  assert.equal(data.article.id, article.slug);
  assert.ok(requested.endsWith(encodeURIComponent(article.slug) + "/"));
  globalThis.fetch = async () => json({}, 404);
  assert.equal((await getArticle("missing")).notFound, true);
  globalThis.fetch = async () => json({}, 503);
  assert.equal((await getArticle("failed")).error, true);
});
