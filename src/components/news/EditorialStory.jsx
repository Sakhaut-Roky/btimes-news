"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Headphones, Clock } from "lucide-react";
import {
  BRAND,
  categoryDisplayName,
  formatRelativeBanglaTime,
  getPillar,
} from "@/lib/brand";

function StoryThumb({ src, alt, priority = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  const effectiveSrc = !failed && src ? src : BRAND.ogImagePath;

  return (
    <div
      className={`relative aspect-[1200/650] w-full overflow-hidden bg-[#101424] ${className}`}
    >
      <img
        src={effectiveSrc}
        alt={alt}
        width={1200}
        height={650}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        onError={() => setFailed(true)}
        className="h-full w-full max-w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

export default function EditorialStory({
  story,
  variant = "default",
  summary = false,
  priority = false,
}) {
  if (!story) return null;
  const href = `/news/${encodeURIComponent(story.id)}`;
  const pillar = getPillar(story.category);
  const displayCategory = categoryDisplayName(
    story.category,
    story.categoryLabel
  );
  const timeText =
    formatRelativeBanglaTime(story.publishedISO) || story.publishedAt;

  // 1. Vibrant Vanity Fair / Rolling Stone Dominant Cover Feature
  if (variant === "cover") {
    return (
      <article className="group rounded-2xl overflow-hidden border border-[#e6e1d8] dark:border-[#242c47] bg-white dark:bg-[#101424] shadow-sm hover:shadow-xl transition-all">
        <div
          className="h-1 w-full"
          style={{ background: pillar.gradient }}
        />
        <Link href={href} className="block">
          <div className="relative overflow-hidden">
            <StoryThumb src={story.image} alt={story.title} priority={priority} />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090b1d]/90 via-[#090b1d]/35 to-transparent" />
            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                কভার স্টোরি
              </span>
              <span
                className="rounded-full px-3 py-1 text-[11px] font-extrabold text-white shadow-md"
                style={{ background: pillar.gradient }}
              >
                {displayCategory}
              </span>
            </div>
            {(story.videoUrl || story.audioUrl) && (
              <div className="absolute right-4 bottom-3.5 flex items-center gap-1.5">
                {story.videoUrl && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] px-2.5 py-1 text-[11px] font-bold text-white shadow">
                    <Play className="h-3 w-3 fill-current" /> ভিডিও
                  </span>
                )}
                {story.audioUrl && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#0A4DA2] to-[#7C3AED] px-2.5 py-1 text-[11px] font-bold text-white shadow">
                    <Headphones className="h-3 w-3" /> অডিও
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="p-5 sm:p-6 text-center bg-gradient-to-b from-white to-[#fffaf7] dark:from-[#101424] dark:to-[#13172e]">
            <h2 className="font-display-bn text-2xl sm:text-[31px] font-black leading-[1.24] text-[#0d0d12] dark:text-white group-hover:text-[#E11D48] dark:group-hover:text-[#F5B731] transition-colors">
              {story.title}
            </h2>
            {summary && story.subtitle && (
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#52525b] dark:text-slate-300 line-clamp-2 max-w-2xl mx-auto">
                {story.subtitle}
              </p>
            )}
            <div className="mt-3.5 flex items-center justify-center gap-2.5 text-xs text-[#6b7280] dark:text-slate-400">
              {story.author && (
                <span className="font-bold text-[#0d0d12] dark:text-slate-200">
                  {story.author}
                </span>
              )}
              {story.author && timeText && <span>•</span>}
              {timeText && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#E11D48]" />
                  {timeText}
                </span>
              )}
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // 2. Colorful Showbiz Wire Item
  if (variant === "wire") {
    return (
      <article className="group py-3 first:pt-0 last:pb-0">
        <Link href={href} className="block">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span
              className="inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-extrabold text-white shadow-2xs"
              style={{ background: pillar.gradient }}
            >
              {displayCategory}
            </span>
            {timeText && (
              <span className="text-[#71717a] dark:text-slate-400">
                {timeText}
              </span>
            )}
          </div>
          <h3 className="mt-1.5 font-display-bn text-[15px] font-bold leading-snug text-[#0d0d12] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-[#F5B731] line-clamp-2 transition-colors">
            {story.title}
          </h3>
        </Link>
      </article>
    );
  }

  // 3. Dark Cinema Theater / Gala Card
  if (variant === "cinema") {
    return (
      <article className="group rounded-xl overflow-hidden border border-white/15 bg-[#121029]/90 hover:border-[#F5B731]/70 transition-all shadow-md">
        <Link href={href} className="block">
          <div className="relative overflow-hidden">
            <StoryThumb src={story.image} alt={story.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span
              className="absolute left-2.5 bottom-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow"
              style={{ background: pillar.gradient }}
            >
              {displayCategory}
            </span>
            {story.videoUrl && (
              <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] text-white shadow-lg group-hover:scale-110 transition-transform">
                <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
              </span>
            )}
          </div>
          <div className="p-3.5">
            <h3 className="font-display-bn text-[15px] font-bold leading-snug text-white group-hover:text-[#F5B731] line-clamp-2 transition-colors">
              {story.title}
            </h3>
          </div>
        </Link>
      </article>
    );
  }

  // 4. Magazine Horizontal Card
  if (variant === "horizontal") {
    return (
      <article className="group py-3 first:pt-0 last:pb-0">
        <Link href={href} className="flex items-start gap-3">
          <div className="w-28 sm:w-32 shrink-0 overflow-hidden rounded-lg">
            <StoryThumb src={story.image} alt={story.title} />
          </div>
          <div className="min-w-0 flex-1">
            <span
              className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white"
              style={{ background: pillar.gradient }}
            >
              {displayCategory}
            </span>
            <h3 className="mt-1 font-display-bn text-[15px] font-bold leading-snug text-[#0d0d12] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-[#F5B731] line-clamp-2 transition-colors">
              {story.title}
            </h3>
            {timeText && (
              <p className="mt-1 flex items-center gap-1 text-[11px] text-[#71717a] dark:text-slate-400">
                <Clock className="h-3 w-3" />
                <span>{timeText}</span>
              </p>
            )}
          </div>
        </Link>
      </article>
    );
  }

  // 5. Compact Text Row
  if (variant === "compact") {
    return (
      <article className="group py-2.5 first:pt-0 last:pb-0">
        <Link href={href} className="block">
          <h3 className="font-display-bn text-[14.5px] font-bold leading-snug text-[#0d0d12] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-[#F5B731] line-clamp-2 transition-colors">
            {story.title}
          </h3>
          {timeText && (
            <span className="mt-1 block text-[11px] text-[#71717a] dark:text-slate-400">
              {timeText}
            </span>
          )}
        </Link>
      </article>
    );
  }

  // 6. Default Vibrant Glossy Entertainment Card
  return (
    <article className="group flex flex-col rounded-xl overflow-hidden border border-[#e6e1d8] dark:border-[#1f2640] bg-white dark:bg-[#101424] shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <Link href={href} className="flex flex-col flex-1">
        <div className="relative overflow-hidden">
          <StoryThumb src={story.image} alt={story.title} priority={priority} />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent" />
          <span
            className="absolute left-2.5 bottom-2.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold text-white shadow-sm"
            style={{ background: pillar.gradient }}
          >
            {displayCategory}
          </span>
          {story.videoUrl && (
            <span className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] text-white shadow">
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
            </span>
          )}
        </div>
        <div className="p-3.5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-display-bn text-[15.5px] font-bold leading-snug text-[#0d0d12] dark:text-slate-100 group-hover:text-[#E11D48] dark:group-hover:text-[#F5B731] line-clamp-2 transition-colors">
              {story.title}
            </h3>
            {summary && story.subtitle && (
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525b] dark:text-slate-300 line-clamp-2">
                {story.subtitle}
              </p>
            )}
          </div>
          {timeText && (
            <p className="mt-2.5 flex items-center gap-1 text-[11px] text-[#71717a] dark:text-slate-400">
              <Clock className="h-3 w-3" style={{ color: pillar.accent }} />
              <span>{timeText}</span>
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
