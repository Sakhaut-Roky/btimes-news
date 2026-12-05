import Link from "next/link";
import { ArrowRight, Sparkles, Camera, Flame } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import PublicAd from "@/components/news/PublicAd";
import EditorialStory from "@/components/news/EditorialStory";
import CinemaTheaterBand from "@/components/news/CinemaTheaterBand";
import NewsState from "@/components/news/NewsState";
import JsonLd from "@/components/seo/JsonLd";
import { getNewsDataset } from "@/lib/news";
import {
  BRAND,
  SITE_URL,
  categoryDisplayName,
  getPillar,
  toBanglaDigits,
} from "@/lib/brand";
import {
  filterEntertainmentCategories,
  groupArticlesByCategory,
  sortArticlesEntertainmentFirst,
} from "@/lib/sections";

export const metadata = {
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": [
        { url: `${SITE_URL}/rss.xml`, title: `${BRAND.banglaName} RSS Feed` },
      ],
    },
  },
};

function MagazineSectionHeader({ title, subtitle, href, slug = "culture" }) {
  const pillar = getPillar(slug);
  return (
    <div
      className="btimes-sec-head"
      style={{ "--sec-accent": pillar.accent }}
    >
      <div>
        {subtitle && (
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white mb-1.5 shadow-2xs"
            style={{ background: pillar.gradient }}
          >
            {subtitle}
          </span>
        )}
        <h2 className="font-display-bn text-2xl sm:text-[26px] font-black text-[#0d0d12] dark:text-white leading-none">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          style={{ color: pillar.accent }}
          className="inline-flex items-center gap-1 rounded-full bg-white/80 dark:bg-white/5 border border-black/5 dark:border-white/10 px-3 py-1 text-xs font-extrabold hover:brightness-95 transition-all"
        >
          <span>সব দেখুন</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const { articles, categories, error } = await getNewsDataset();

  const prioritized = sortArticlesEntertainmentFirst(articles);
  const byCategory = groupArticlesByCategory(prioritized);
  const orderedCategories = filterEntertainmentCategories(categories).filter(
    (c) =>
      !["latest", "photostory", "tube", "newstoday", "archive"].includes(c.slug) &&
      (byCategory.get(c.slug)?.length || 0) > 0
  );

  const topHeadlinesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${BRAND.banglaName} — প্রধান বিনোদন সংবাদ`,
    url: SITE_URL,
    numberOfItems: Math.min(prioritized.length, 12),
    itemListElement: prioritized.slice(0, 12).map((a, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/news/${encodeURIComponent(a.id)}`,
      name: a.title,
    })),
  };

  // Band 1: Variety × Vanity Fair Entertainment Hero
  const used = new Set();
  const coverStory = prioritized.find((a) => a.image) || prioritized[0];
  if (coverStory) used.add(coverStory.id);

  const subCovers = prioritized.filter((a) => !used.has(a.id)).slice(0, 2);
  subCovers.forEach((s) => used.add(s.id));

  const latestWire = prioritized.filter((a) => !used.has(a.id)).slice(0, 6);
  latestWire.forEach((s) => used.add(s.id));

  // Right Rail: আলোচিত বিনোদন
  const trendingFive = (() => {
    const viewed = prioritized.filter((a) => typeof a.views === "number" && a.views > 0);
    if (viewed.length >= 3) {
      return [...viewed].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
    }
    const fresh = prioritized.filter((a) => !used.has(a.id)).slice(0, 5);
    if (fresh.length > 0) return fresh;
    return prioritized.slice(0, 5);
  })();

  // Band 2: 4-Column Glossy Spotlight Strip
  const spotlightFour = prioritized
    .filter((a) => !used.has(a.id) && a.image)
    .slice(0, 4);
  spotlightFour.forEach((s) => used.add(s.id));

  // Band 5: Red-Carpet Photo Lookbook
  const lookbookPool = (() => {
    const photoTagged = prioritized.filter(
      (a) => a.category === "photostory" || (a.photos && a.photos.length > 0)
    );
    if (photoTagged.length >= 2) return photoTagged.slice(0, 5);
    return prioritized.filter((a) => a.image && !used.has(a.id)).slice(0, 5);
  })();

  const hasWireColumn = latestWire.length > 0;

  return (
    <>
      {prioritized.length > 0 && <JsonLd data={topHeadlinesSchema} />}
      <Header showTicker />

      <main className="flex-1">
        <h1 className="sr-only">
          {BRAND.banglaName} ({BRAND.name}) — {BRAND.tagline}
        </h1>

        <div className="site-container pt-6 pb-4">
          {error && <NewsState error />}
          {!error && !prioritized.length && (
            <NewsState emptyText="বিনোদন বিভাগে এখনো কোনো সংবাদ প্রকাশিত হয়নি।" />
          )}

          {/* BAND 1: VIBRANT 3-COLUMN ENTERTAINMENT HERO */}
          {prioritized.length > 0 && (
            <section aria-label="প্রধান বিনোদন ও কভার স্টোরি">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left 3 Cols: Fast-Twitch Colorful Entertainment Wire */}
                {hasWireColumn && (
                  <div className="lg:col-span-3 order-2 lg:order-1 rounded-2xl border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] overflow-hidden shadow-2xs">
                    <div className="h-1 w-full bg-gradient-to-r from-[#E11D48] via-[#7C3AED] to-[#0A4DA2]" />
                    <div className="p-4">
                      <div className="pb-2.5 mb-3 border-b border-[#eee9e0] dark:border-[#1f2640] flex items-center justify-between">
                        <h2 className="inline-flex items-center gap-1.5 font-display-bn text-lg font-black text-[#0d0d12] dark:text-white">
                          <Flame className="h-4 w-4 text-[#E11D48]" />
                          সর্বশেষ ওয়্যার
                        </h2>
                        <Link
                          href="/archive"
                          className="text-[11px] font-extrabold text-[#E11D48] hover:underline"
                        >
                          সব →
                        </Link>
                      </div>
                      <div className="divide-y divide-[#eee9e0] dark:divide-[#1f2640]">
                        {latestWire.map((story) => (
                          <EditorialStory
                            key={story.id}
                            story={story}
                            variant="wire"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Center Dominant Magazine Cover Story + Sub-Features */}
                <div
                  className={`${
                    hasWireColumn
                      ? "lg:col-span-6 order-1 lg:order-2"
                      : "lg:col-span-8 order-1"
                  } space-y-5`}
                >
                  {coverStory && (
                    <EditorialStory
                      story={coverStory}
                      variant="cover"
                      summary
                      priority
                    />
                  )}
                  {subCovers.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {subCovers.map((story) => (
                        <EditorialStory key={story.id} story={story} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Rail: Vibrant Gradient আলোচিত বিনোদন Ranked Rail + Sidebar Ad */}
                <aside
                  className={`${
                    hasWireColumn
                      ? "lg:col-span-3 order-3"
                      : "lg:col-span-4 order-2"
                  } space-y-5`}
                >
                  <div className="rounded-2xl border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] overflow-hidden shadow-sm">
                    <div className="bg-gradient-to-r from-[#0A4DA2] via-[#7C3AED] to-[#E11D48] px-4 py-3 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#F5B731]" />
                      <h2 className="font-display-bn text-lg font-black text-white leading-none">
                        আলোচিত বিনোদন
                      </h2>
                    </div>

                    <ol className="p-4 divide-y divide-[#eee9e0] dark:divide-[#1f2640]">
                      {trendingFive.map((story, idx) => {
                        const pillar = getPillar(story.category);
                        return (
                          <li key={story.id} className="py-3 first:pt-0.5 last:pb-0">
                            <Link
                              href={`/news/${encodeURIComponent(story.id)}`}
                              className="group flex items-start gap-3"
                            >
                              <span
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display-bn text-sm font-black text-white shadow-xs group-hover:scale-105 transition-transform"
                                style={{ background: pillar.gradient }}
                              >
                                ০{toBanglaDigits(idx + 1)}
                              </span>
                              <div className="min-w-0 flex-1">
                                <span
                                  className="block text-[10.5px] font-extrabold"
                                  style={{ color: pillar.accent }}
                                >
                                  {categoryDisplayName(
                                    story.category,
                                    story.categoryLabel
                                  )}
                                </span>
                                <h3 className="mt-0.5 font-display-bn text-[14.5px] font-bold leading-snug text-[#0d0d12] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-[#F5B731] line-clamp-2 transition-colors">
                                  {story.title}
                                </h3>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  <PublicAd slot="SIDEBAR" />
                </aside>
              </div>
            </section>
          )}

          {/* BAND 2: VIBRANT AURORA 4-COLUMN SPOTLIGHT SHOWCASE */}
          {spotlightFour.length > 0 && (
            <section
              aria-label="স্পটলাইট"
              className="btimes-spotlight-band mt-12 rounded-2xl border border-[#ec4899]/20 dark:border-[#7C3AED]/30 p-5 sm:p-6 shadow-xs"
            >
              <MagazineSectionHeader
                title="স্পটলাইট ও বিশেষ ফিচার"
                subtitle="Spotlight"
                href="/archive"
                slug="bollywood"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {spotlightFour.map((story) => (
                  <EditorialStory key={story.id} story={story} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* BAND 3: FULL-BLEED VIBRANT CINEMA THEATER STAGE */}
        {prioritized.length > 0 && <CinemaTheaterBand articles={prioritized} />}

        {/* BAND 4: COLOR-CODED ENTERTAINMENT CATEGORY VERTICALS */}
        {orderedCategories.length > 0 && (
          <div className="site-container space-y-12">
            {orderedCategories.slice(0, 6).map((cat, idx) => {
              const list = (byCategory.get(cat.slug) || []).slice(0, 6);
              if (!list.length) return null;
              const href = `/category/${encodeURIComponent(cat.slug)}`;

              if (idx % 2 === 0 && list.length >= 3) {
                const [lead, ...rest] = list;
                return (
                  <section key={cat.slug} aria-label={cat.name}>
                    <MagazineSectionHeader
                      title={cat.name}
                      subtitle="Entertainment Desk"
                      href={href}
                      slug={cat.slug}
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                      <div className="lg:col-span-6">
                        <EditorialStory story={lead} summary />
                      </div>
                      <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {rest.slice(0, 4).map((story) => (
                          <EditorialStory key={story.id} story={story} />
                        ))}
                      </div>
                    </div>
                  </section>
                );
              }

              return (
                <section key={cat.slug} aria-label={cat.name}>
                  <MagazineSectionHeader
                    title={cat.name}
                    subtitle="Showbiz"
                    href={href}
                    slug={cat.slug}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {list.slice(0, 3).map((story) => (
                      <EditorialStory key={story.id} story={story} />
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Additional Color-Themed Showbiz Special Desks (Paired 2-Column Cards) */}
            {orderedCategories.length > 6 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
                {orderedCategories.slice(6, 14).map((cat) => {
                  const list = (byCategory.get(cat.slug) || []).slice(0, 3);
                  if (!list.length) return null;
                  const href = `/category/${encodeURIComponent(cat.slug)}`;
                  const pillar = getPillar(cat.slug);
                  const [lead, ...rest] = list;
                  return (
                    <section
                      key={cat.slug}
                      aria-label={cat.name}
                      className="rounded-2xl overflow-hidden border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] shadow-xs"
                    >
                      <div
                        className="h-1.5 w-full"
                        style={{ background: pillar.gradient }}
                      />
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#eee9e0] dark:border-[#1f2640]">
                          <div className="flex items-center gap-2">
                            <span
                              className="inline-block h-3 w-3 rounded-full"
                              style={{ background: pillar.gradient }}
                            />
                            <h2 className="font-display-bn text-2xl font-black text-[#0d0d12] dark:text-white leading-none">
                              {cat.name}
                            </h2>
                          </div>
                          <Link
                            href={href}
                            style={{ color: pillar.accent }}
                            className="inline-flex items-center gap-1 text-xs font-extrabold hover:underline"
                          >
                            <span>সব দেখুন</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <div className="space-y-4">
                          <EditorialStory story={lead} summary />
                          {rest.length > 0 && (
                            <div className="divide-y divide-[#eee9e0] dark:divide-[#1f2640] border-t border-[#eee9e0] dark:border-[#1f2640] pt-1">
                              {rest.map((story) => (
                                <EditorialStory
                                  key={story.id}
                                  story={story}
                                  variant="wire"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </section>
                  );
                })}
              </div>
            )}

            {/* BAND 5: VELVET GALA RED-CARPET PHOTO LOOKBOOK */}
            {lookbookPool.length >= 2 && (
              <section
                aria-label="রেড-কার্পেট ফটো লুকবুক"
                className="btimes-gala-lookbook rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-white/10"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-6 border-b border-white/15">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D48] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white shadow">
                      <Camera className="h-3 w-3" /> Photo Lookbook
                    </span>
                    <h2 className="mt-2 font-display-bn text-2xl sm:text-3xl font-black text-white leading-none">
                      রেড-কার্পেট ফটো লুকবুক
                    </h2>
                  </div>
                  <Link
                    href="/photostory"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#F5B731] hover:text-[#070913] border border-white/20 px-4 py-1.5 text-xs font-extrabold text-white transition-colors"
                  >
                    <span>সব গ্যালারি</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <Link
                    href={`/news/${encodeURIComponent(lookbookPool[0].id)}`}
                    className="group lg:col-span-7 relative rounded-xl overflow-hidden border border-white/15 bg-black block min-h-[280px]"
                  >
                    <img
                      src={lookbookPool[0].image || BRAND.ogImagePath}
                      alt={lookbookPool[0].title}
                      width={1200}
                      height={650}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090b1d]/95 via-[#090b1d]/30 to-transparent" />
                    <div className="absolute left-5 right-5 bottom-5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D48] px-3 py-0.5 text-[11px] font-extrabold text-white shadow">
                        <Camera className="h-3 w-3" /> ফটো গ্যালারি
                      </span>
                      <h3 className="mt-2 font-display-bn text-xl sm:text-2xl font-black text-white group-hover:text-[#F5B731] transition-colors line-clamp-2">
                        {lookbookPool[0].title}
                      </h3>
                    </div>
                  </Link>

                  <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                    {lookbookPool.slice(1, 5).map((story) => (
                      <EditorialStory
                        key={story.id}
                        story={story}
                        variant="cinema"
                      />
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
