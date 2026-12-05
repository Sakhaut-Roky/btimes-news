"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sun,
  Moon,
  Sparkles,
  Film,
  Camera,
} from "lucide-react";
import { useNews } from "@/components/news/NewsProvider";
import { useTheme } from "@/components/ThemeProvider";
import PublicAd from "@/components/news/PublicAd";
import {
  FacebookIcon,
  TwitterIcon,
  YouTubeIcon,
} from "@/components/common/SocialIcons";
import {
  BRAND,
  SITE_URL,
  categoryDisplayName,
  formatUtilityDate,
  getPillar,
} from "@/lib/brand";
import { buildMenuRows, sortArticlesEntertainmentFirst } from "@/lib/sections";

export default function Header({ showTicker = true }) {
  const pathname = usePathname();
  const router = useRouter();
  const { categories = [], articles = [], dateLabel } = useNews();
  const { theme, toggleTheme } = useTheme();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [tickerIdx, setTickerIdx] = useState(0);

  const { primary, secondary, all } = buildMenuRows(categories);

  const tickerStories = (() => {
    const breaking = articles.filter((a) => a.isLive);
    if (breaking.length > 0) return breaking.slice(0, 10);
    return sortArticlesEntertainmentFirst(articles).slice(0, 10);
  })();

  const formattedDate = formatUtilityDate() || dateLabel;

  useEffect(() => {
    if (!showTicker || tickerStories.length <= 1) return;
    const timer = window.setInterval(() => {
      setTickerIdx((i) => (i + 1) % tickerStories.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [showTicker, tickerStories.length]);

  const searchResults = (() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return articles
      .filter((a) => {
        const cat = categoryDisplayName(a.category, a.categoryLabel).toLowerCase();
        return (
          (a.title || "").toLowerCase().includes(q) ||
          (a.subtitle || "").toLowerCase().includes(q) ||
          cat.includes(q)
        );
      })
      .slice(0, 6);
  })();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const currentTicker =
    tickerStories[tickerIdx % Math.max(1, tickerStories.length)];

  return (
    <header className="w-full bg-[#FAF8F5] dark:bg-[#070913]">
      {/* Vibrant 5-Stop Entertainment Spectrum Top Rule */}
      <div className="btimes-spectrum-bar h-[3px] w-full" />

      {/* Vibrant Midnight-Plum Top Breaking Showbiz Wire Bar */}
      <div className="bg-gradient-to-r from-[#0a102b] via-[#190e38] to-[#260c2e] text-white border-b border-white/10">
        <div className="site-container flex items-center justify-between gap-3 py-2 text-xs">
          {/* Live Breaking Showbiz Wire */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {showTicker && currentTicker ? (
              <>
                <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                  শোবিজ ওয়্যার
                </span>
                <Link
                  href={`/news/${encodeURIComponent(currentTicker.id)}`}
                  className="truncate text-xs font-semibold text-slate-100 hover:text-[#F5B731] transition-colors"
                >
                  {currentTicker.title}
                </Link>
                {tickerStories.length > 1 && (
                  <div className="hidden md:flex items-center shrink-0 gap-0.5 pl-1">
                    <button
                      type="button"
                      aria-label="পূর্ববর্তী শিরোনাম"
                      onClick={() =>
                        setTickerIdx(
                          (i) =>
                            (i - 1 + tickerStories.length) %
                            tickerStories.length
                        )
                      }
                      className="p-0.5 text-slate-300 hover:text-[#F5B731] transition-colors"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="পরবর্তী শিরোনাম"
                      onClick={() =>
                        setTickerIdx((i) => (i + 1) % tickerStories.length)
                      }
                      className="p-0.5 text-slate-300 hover:text-[#F5B731] transition-colors"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <span className="text-slate-300 font-medium">{formattedDate}</span>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden lg:inline text-[11px] text-slate-300/90">
              {formattedDate}
            </span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 hover:border-[#F5B731] hover:text-[#F5B731] px-2.5 py-0.5 text-[11px] font-bold transition-colors"
            >
              <ShieldCheck className="h-3 w-3 text-[#F5B731]" />
              <span className="hidden sm:inline">এডিটরিয়াল ডেস্ক</span>
              <span className="sm:hidden">ডেস্ক</span>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="থিম পরিবর্তন করুন"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 hover:border-[#F5B731] transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5 text-[#F5B731]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-slate-100" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label="সংবাদ খুঁজুন"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 hover:border-[#F5B731] hover:text-[#F5B731] transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Centered Colorful Aurora Entertainment Masthead */}
      <div className="btimes-masthead-aurora border-b border-[#e6e1d8] dark:border-[#1f2640]">
        <div className="site-container py-4 sm:py-5 flex items-center justify-between gap-4">
          {/* Left Menu Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="সব সংবাদের বিভাগ খুলুন"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/30 dark:border-[#7C3AED]/50 bg-white/90 dark:bg-[#101424] px-3.5 py-1.5 text-xs font-extrabold text-[#0d0d12] dark:text-slate-100 hover:bg-gradient-to-r hover:from-[#0A4DA2] hover:to-[#7C3AED] hover:text-white hover:border-transparent transition-all shadow-2xs"
            >
              <Menu className="h-4 w-4 text-[#7C3AED] group-hover:text-white" />
              <span>বিভাগ</span>
            </button>
          </div>

          {/* Center Official Circular btimes Emblem + Vibrant Gradient Lockup */}
          <Link
            href="/"
            className="inline-flex flex-col items-center text-center group"
          >
            <div className="flex items-center gap-3">
              <img
                src={BRAND.logoPath}
                alt={`${BRAND.name} (${BRAND.banglaName})`}
                className="h-12 w-12 sm:h-16 sm:w-16 object-contain drop-shadow-[0_6px_18px_rgba(124,58,237,0.35)] group-hover:scale-105 transition-transform duration-300"
              />
              <div className="text-left">
                <span className="block font-display-bn text-2xl sm:text-4xl font-black tracking-tight leading-none text-[#0d0d12] dark:text-white">
                  <span className="text-[#0A4DA2] dark:text-[#38bdf8]">b</span>
                  <span>times</span>
                  <span className="ml-2 text-base sm:text-xl font-black bg-gradient-to-r from-[#E11D48] via-[#C026D3] to-[#EA580C] bg-clip-text text-transparent">
                    বিটাইমস
                  </span>
                </span>
                <span className="mt-1 hidden sm:inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.1em] text-[#7C3AED] dark:text-[#F5B731]">
                  <Sparkles className="h-3 w-3 text-[#E11D48] dark:text-[#F5B731]" />
                  {BRAND.tagline}
                </span>
              </div>
            </div>
          </Link>

          {/* Right Vibrant Gradient Quick Links */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/tube"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] hover:brightness-110 px-3.5 py-1.5 text-xs font-extrabold text-white transition-all shadow-sm"
            >
              <Film className="h-3.5 w-3.5" />
              <span>ভিডিও</span>
            </Link>
            <Link
              href="/photostory"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0A4DA2] to-[#7C3AED] hover:brightness-110 px-3.5 py-1.5 text-xs font-extrabold text-white transition-all shadow-sm"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>ছবি</span>
            </Link>
          </div>
          <div className="md:hidden w-16 flex justify-end">
            <Link
              href="/tube"
              aria-label="ভিডিও থিয়েটার"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] text-white shadow-sm"
            >
              <Film className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky 2-Tier Colorful Editorial Category Bar */}
      <nav
        aria-label="মূল বিভাগসমূহ"
        className="sticky top-0 z-40 border-b border-[#e6e1d8] dark:border-[#1f2640] bg-white/95 dark:bg-[#070913]/95 backdrop-blur-md shadow-[0_2px_10px_rgba(124,58,237,0.05)]"
      >
        <div className="site-container flex items-center justify-start md:justify-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
          <Link
            href="/"
            className={`shrink-0 px-3 py-3 text-[13.5px] font-extrabold border-b-[3px] transition-colors ${
              pathname === "/"
                ? "border-[#E11D48] text-[#E11D48]"
                : "border-transparent text-[#0d0d12] dark:text-slate-200 hover:text-[#E11D48]"
            }`}
          >
            প্রচ্ছদ
          </Link>

          {primary.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const pillar = getPillar(item.slug);
            return (
              <Link
                key={item.slug}
                href={item.href}
                style={
                  isActive
                    ? { borderBottomColor: pillar.accent, color: pillar.accent }
                    : undefined
                }
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-3 text-[13.5px] font-bold border-b-[3px] transition-colors ${
                  isActive
                    ? ""
                    : "border-transparent text-[#27272a] dark:text-slate-200 hover:text-[#0A4DA2] dark:hover:text-[#F5B731]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: pillar.accent }}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Secondary Compact Colorful Sub-Desks Strip */}
        {secondary.length > 0 && (
          <div className="border-t border-[#eee9e0] dark:border-[#182038] bg-gradient-to-r from-[#fff5f7] via-[#f8f5ff] to-[#f0f7ff] dark:from-[#0c0e22] dark:via-[#130d26] dark:to-[#0a1328]">
            <div className="site-container flex items-center justify-start md:justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1.5">
              {secondary.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                const pillar = getPillar(item.slug);
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    style={
                      isActive ? { background: pillar.gradient } : undefined
                    }
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-bold transition-all ${
                      isActive
                        ? "text-white shadow-xs"
                        : "bg-white/80 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#3f3f46] dark:text-slate-200 hover:bg-white dark:hover:bg-white/15 hover:shadow-2xs"
                    }`}
                  >
                    {!isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: pillar.accent }}
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Expandable Live Search Drawer */}
      {searchOpen && (
        <div className="border-b border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424]">
          <div className="site-container py-3.5">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="তারকা, সিনেমা, নাটক, ওটিটি বা কে-ড্রামার খবর খুঁজুন..."
                autoFocus
                className="flex-1 rounded-full border border-[#7C3AED]/30 dark:border-[#242c47] bg-[#FAF8F5] dark:bg-[#070913] px-4 py-2 text-sm text-[#0d0d12] dark:text-white focus:border-[#E11D48] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#0A4DA2] to-[#7C3AED] hover:brightness-110 px-5 py-2 text-sm font-bold text-white transition-all"
              >
                খুঁজুন
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="বন্ধ করুন"
                className="rounded-full border border-[#d6d0c4] dark:border-[#242c47] p-2 text-[#52525b] dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {searchResults.map((a) => {
                  const pillar = getPillar(a.category);
                  return (
                    <Link
                      key={a.id}
                      href={`/news/${encodeURIComponent(a.id)}`}
                      onClick={() => setSearchOpen(false)}
                      className="rounded-lg border border-[#e6e1d8] dark:border-[#1f2640] bg-[#FAF8F5] dark:bg-[#070913] px-3.5 py-2.5 text-xs hover:border-[#7C3AED] transition-colors"
                    >
                      <span
                        className="font-extrabold"
                        style={{ color: pillar.accent }}
                      >
                        {categoryDisplayName(a.category, a.categoryLabel)}
                      </span>
                      <p className="mt-0.5 font-display-bn font-bold text-[#0d0d12] dark:text-white line-clamp-1">
                        {a.title}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Optional Top Banner Ad (Occupies 0px when no active backend ad) */}
      <PublicAd slot="BANNER_TOP" />

      {/* Luxury Colorful Slide-Over Magazine Menu Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-full bg-[#FAF8F5] dark:bg-[#070913] h-full shadow-2xl flex flex-col border-r border-[#e6e1d8] dark:border-[#1f2640]">
            <div className="bg-gradient-to-r from-[#0a102b] via-[#1b0e38] to-[#2c0d30] px-4 py-4 flex items-center justify-between border-b border-white/10">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img
                  src={BRAND.logoPath}
                  alt={BRAND.name}
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <span className="block font-display-bn text-lg font-black text-white leading-none">
                    btimes
                  </span>
                  <span className="text-[10px] font-bold text-[#F5B731]">
                    বিটাইমস এন্টারটেইনমেন্ট
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="মেনু বন্ধ করুন"
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-[#E11D48] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="block rounded-lg bg-gradient-to-r from-[#0A4DA2] via-[#7C3AED] to-[#E11D48] px-3.5 py-2.5 text-sm font-extrabold text-white shadow-xs"
              >
                প্রচ্ছদ
              </Link>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {all.map((item) => {
                  const pillar = getPillar(item.slug);
                  return (
                    <Link
                      key={item.slug}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] px-3 py-2 text-xs font-bold text-[#0d0d12] dark:text-slate-100 hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:border-[#F5B731] dark:hover:text-[#F5B731] truncate transition-colors"
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: pillar.accent }}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
              <Link
                href="/sitemap-page"
                onClick={() => setDrawerOpen(false)}
                className="block mt-3 rounded-lg border border-[#7C3AED]/30 dark:border-[#242c47] px-3 py-2 text-xs font-bold text-center text-[#7C3AED] dark:text-[#F5B731] hover:bg-[#7C3AED]/5"
              >
                সম্পূর্ণ সাইট ম্যাপ →
              </Link>
            </div>

            <div className="p-4 border-t border-[#e6e1d8] dark:border-[#1f2640] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A4DA2] text-white"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/tube"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="ভিডিও"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] text-white"
                >
                  <YouTubeIcon className="h-4 w-4" />
                </Link>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(BRAND.banglaName)}&url=${encodeURIComponent(SITE_URL)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0d0d12] text-white"
                >
                  <TwitterIcon className="h-3.5 w-3.5" />
                </a>
              </div>
              <Link
                href="/admin/login"
                onClick={() => setDrawerOpen(false)}
                className="text-xs font-extrabold text-[#E11D48] hover:underline"
              >
                এডিটরিয়াল ডেস্ক →
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
