import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronRight } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import PublicAd from "@/components/news/PublicAd";
import EditorialStory from "@/components/news/EditorialStory";
import NewsSidebar from "@/components/news/NewsSidebar";
import NewsState from "@/components/news/NewsState";
import JsonLd from "@/components/seo/JsonLd";
import { getNewsDataset } from "@/lib/news";
import { decodeSegment } from "@/lib/news-format";
import { categoryHref } from "@/lib/navigation";
import { isEntertainmentCategory } from "@/lib/sections";
import { BRAND, SITE_URL, getPillar, toBanglaDigits } from "@/lib/brand";

const LEGACY_REDIRECTS = {
  glitz: "culture",
  entertainment: "culture",
  binodon: "culture",
};

const SPECIAL_SLUGS = ["latest", "photostory", "tube", "newstoday", "archive"];

export async function generateMetadata({ params }) {
  const rawSlug = decodeSegment((await params).slug);
  if (!isEntertainmentCategory(rawSlug)) return { title: "পৃষ্ঠা পাওয়া যায়নি" };
  const { categories } = await getNewsDataset();
  const backendCat = categories.find((c) => c.slug === rawSlug);
  if (!backendCat) return { title: "বিনোদন বিভাগ" };

  const titleName = backendCat.name;
  const canonical = `${SITE_URL}/category/${encodeURIComponent(rawSlug)}`;
  const description = `${BRAND.banglaName}-এ ${titleName} বিভাগের সর্বশেষ বিনোদন সংবাদ ও প্রতিবেদন।`;

  return {
    title: `${titleName} — সর্বশেষ বিনোদন সংবাদ`,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${titleName} | ${BRAND.banglaName}`,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: "bn_BD",
      type: "website",
    },
  };
}

export default async function CategoryPage({ params, searchParams }) {
  const rawSlug = decodeSegment((await params).slug);
  const sp = await searchParams;
  const page = Math.max(1, Number(sp?.page) || 1);

  if (SPECIAL_SLUGS.includes(rawSlug)) {
    redirect(categoryHref(rawSlug));
  }

  if (!isEntertainmentCategory(rawSlug)) {
    notFound();
  }

  const dataset = await getNewsDataset();
  const backendCategory = dataset.categories.find((c) => c.slug === rawSlug);

  if (!backendCategory) {
    const mapped = LEGACY_REDIRECTS[rawSlug.toLowerCase()];
    if (mapped && dataset.categories.some((c) => c.slug === mapped)) {
      redirect(`/category/${encodeURIComponent(mapped)}`);
    }
    notFound();
  }

  const sectionName = backendCategory.name;
  const list = dataset.articles.filter((a) => a.category === rawSlug);
  const loadError = dataset.error;

  const perPage = 12;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const slice = list.slice((currentPage - 1) * perPage, currentPage * perPage);
  const pillar = getPillar(rawSlug);
  const canonical = `${SITE_URL}/category/${encodeURIComponent(rawSlug)}`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${sectionName} — ${BRAND.banglaName}`,
    url: canonical,
    inLanguage: "bn-BD",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: slice.length,
      itemListElement: slice.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/news/${encodeURIComponent(a.id)}`,
        name: a.title,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "প্রচ্ছদ", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: sectionName, item: canonical },
    ],
  };

  const pageHref = (p) =>
    `/category/${encodeURIComponent(rawSlug)}${p > 1 ? `?page=${p}` : ""}`;

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Header />
      <PublicAd slot="BANNER_TOP" />

      <main className="flex-1 site-container py-6 sm:py-8">
        <div
          className="rounded-2xl overflow-hidden border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] shadow-xs mb-6"
        >
          <div className="h-1.5 w-full" style={{ background: pillar.gradient }} />
          <div className="px-5 py-4 sm:px-6 sm:py-5">
            <nav className="flex flex-wrap items-center gap-1.5 text-xs text-[#6b7280] dark:text-slate-400 mb-2">
              <Link href="/" className="hover:text-[#0A4DA2]">
                প্রচ্ছদ
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                href={`/category/${encodeURIComponent(rawSlug)}`}
                className="font-bold text-[#0d0d12] dark:text-white hover:text-[#0A4DA2]"
              >
                {sectionName}
              </Link>
            </nav>

            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-8 w-2 rounded-full"
                  style={{ background: pillar.gradient }}
                />
                <h1 className="font-display-bn text-3xl sm:text-4xl font-black text-[#0d0d12] dark:text-white">
                  {sectionName}
                </h1>
              </div>
              <span
                className="rounded-full px-3 py-1 text-xs font-extrabold text-white shadow-2xs"
                style={{ background: pillar.gradient }}
              >
                মোট সংবাদ: {toBanglaDigits(list.length)}টি
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {loadError ? (
              <NewsState error />
            ) : slice.length === 0 ? (
              <NewsState emptyText="এই বিভাগে এখনো কোনো বিনোদন সংবাদ প্রকাশিত হয়নি।" />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {slice.map((story, idx) => (
                    <EditorialStory
                      key={story.id}
                      story={story}
                      summary={idx < 2}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="পৃষ্ঠা নেভিগেশন"
                    className="mt-8 flex items-center justify-center gap-2"
                  >
                    {currentPage > 1 && (
                      <Link
                        href={pageHref(currentPage - 1)}
                        className="rounded border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] px-4 py-2 text-xs font-bold hover:border-[#0A4DA2]"
                      >
                        ← পূর্ববর্তী
                      </Link>
                    )}
                    <span className="px-3 py-2 text-xs font-extrabold text-[#4b5563] dark:text-slate-300">
                      পৃষ্ঠা {toBanglaDigits(currentPage)} /{" "}
                      {toBanglaDigits(totalPages)}
                    </span>
                    {currentPage < totalPages && (
                      <Link
                        href={pageHref(currentPage + 1)}
                        className="rounded bg-[#0A4DA2] px-4 py-2 text-xs font-bold text-white hover:bg-[#083C80]"
                      >
                        পরবর্তী →
                      </Link>
                    )}
                  </nav>
                )}
              </>
            )}
          </div>

          <div className="lg:col-span-4">
            <NewsSidebar articles={dataset.articles} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
