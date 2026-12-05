"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  Film,
  Play,
  Pause,
  Headphones,
  ArrowRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import VideoPlayer from "@/components/news/VideoPlayer";
import { categoryDisplayName, getPillar } from "@/lib/brand";

export default function CinemaTheaterBand({ articles = [] }) {
  const videoStories = articles.filter((a) => a.videoUrl);
  const audioStory = articles.find((a) => a.audioUrl);
  const stagePool =
    videoStories.length > 0
      ? videoStories.slice(0, 5)
      : articles.filter((a) => a.image).slice(0, 5);

  const [activeIdx, setActiveIdx] = useState(0);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef(null);

  if (stagePool.length === 0) return null;

  const active = stagePool[activeIdx % stagePool.length];
  const hasRealVideos = videoStories.length > 0;

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
      setPlayingAudio(true);
    } else {
      audioRef.current.pause();
      setPlayingAudio(false);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
    setMuted(audioRef.current.muted);
  };

  return (
    <section
      aria-label="বিটাইমস সিনেমা থিয়েটার"
      className="btimes-cinema-stage w-full py-12 my-12 border-y border-white/10 text-white"
    >
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-7 border-b border-white/15">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5B731]">
              <Film className="h-4 w-4 text-[#C8102E]" />
              btimes সিনেমা ও ভিডিও থিয়েটার
            </span>
            <h2 className="mt-1.5 font-display-bn text-2xl sm:text-3xl font-black text-white">
              {hasRealVideos
                ? "ট্রেলার, ইন্টারভিউ ও শোবিজ ভিডিও"
                : "ভিজ্যুয়াল স্টোরি ও মাল্টিমিডিয়া স্টেজ"}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/tube"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] hover:brightness-110 px-4 py-1.5 text-xs font-extrabold text-white transition-all shadow-md"
            >
              <span>সব ভিডিও</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/photostory"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B731]/50 bg-white/10 hover:bg-[#F5B731] hover:text-[#070913] px-4 py-1.5 text-xs font-bold text-white transition-colors"
            >
              <span>ফটো লুকবুক</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main 8-Col Cinema Stage */}
          <div className="lg:col-span-8 space-y-4">
            {active.videoUrl ? (
              <VideoPlayer
                url={active.videoUrl}
                title={active.title}
                poster={active.image}
              />
            ) : (
              <Link
                href={`/news/${encodeURIComponent(active.id)}`}
                className="group relative block aspect-[1200/650] rounded-xl overflow-hidden border border-white/15 bg-black"
              >
                {active.image && (
                  <img
                    src={active.image}
                    alt={active.title}
                    width={1200}
                    height={650}
                    className="h-full w-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-[#070913]/25 to-transparent" />
                <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <span
                      className="inline-block rounded-full px-3 py-0.5 text-[11px] font-extrabold text-white shadow"
                      style={{ background: getPillar(active.category).gradient }}
                    >
                      {categoryDisplayName(active.category, active.categoryLabel)}
                    </span>
                    <h3 className="mt-2 font-display-bn text-xl sm:text-2xl font-black text-white line-clamp-2 group-hover:text-[#F5B731] transition-colors">
                      {active.title}
                    </h3>
                  </div>
                  <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#E11D48] to-[#F97316] text-white shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>
              </Link>
            )}

            {active.videoUrl && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display-bn text-xl font-extrabold text-white">
                  {active.title}
                </h3>
                <Link
                  href={`/news/${encodeURIComponent(active.id)}`}
                  className="text-xs font-extrabold text-[#F5B731] hover:underline"
                >
                  পূর্ণ প্রতিবেদন পড়ুন →
                </Link>
              </div>
            )}
          </div>

          {/* Right 4-Col Interactive Playlist + Real API Audio Strip */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2">
              <p className="px-1 text-[11px] font-extrabold uppercase tracking-wider text-[#F5B731]">
                পরবর্তী স্টোরি
              </p>
              {stagePool.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left flex items-start gap-3 rounded-lg p-2 border transition-colors ${
                    idx === activeIdx
                      ? "border-[#F5B731] bg-white/10"
                      : "border-transparent hover:bg-white/5"
                  }`}
                >
                  <div className="relative w-24 shrink-0 aspect-[1200/650] rounded overflow-hidden bg-black">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#C8102E] text-white">
                      <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10.5px] font-bold text-[#F5B731]">
                      {categoryDisplayName(item.category, item.categoryLabel)}
                    </span>
                    <p className="mt-0.5 font-display-bn text-xs font-bold leading-snug text-white line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Real API Audio Bulletin Bar */}
            <div className="rounded-xl border border-[#F5B731]/30 bg-gradient-to-r from-[#0A4DA2]/35 to-[#101424] p-3.5">
              {audioStory ? (
                <div>
                  <audio
                    ref={audioRef}
                    src={audioStory.audioUrl}
                    onEnded={() => setPlayingAudio(false)}
                    preload="none"
                  />
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#F5B731]">
                    <Headphones className="h-4 w-4" />
                    <Link
                      href={`/news/${encodeURIComponent(audioStory.id)}`}
                      className="truncate hover:underline"
                    >
                      অডিও সংস্করণ · {audioStory.title}
                    </Link>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleAudio}
                      aria-label={playingAudio ? "বিরতি" : "শুনুন"}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8102E] text-white"
                    >
                      {playingAudio ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                      )}
                    </button>
                    <div className="h-1 flex-1 rounded-full bg-white/20" />
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label="ভলিউম"
                      className="text-slate-300 hover:text-white"
                    >
                      {muted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#F5B731]">
                    <Headphones className="h-4 w-4" />
                    অডিও সংবাদ এডিশন
                  </span>
                  <Link
                    href={`/news/${encodeURIComponent(active.id)}`}
                    className="font-extrabold text-white hover:text-[#F5B731] transition-colors"
                  >
                    বিস্তারিত →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
