"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, ShieldCheck, Rss } from "lucide-react";
import { BRAND, SITE_URL } from "@/lib/brand";
import {
  FacebookIcon,
  YouTubeIcon,
  TwitterIcon,
} from "@/components/common/SocialIcons";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Advertisement", href: "/advertise" },
  { label: "Privacy & Policies", href: "/privacy" },
  { label: "Cookies Policy", href: "/cookies" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "DMCA", href: "/dmca" },
  { label: "Sitemap", href: "/sitemap-page" },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-16 bg-[#070913] text-slate-200">
      {/* Signature Sapphire-Gold-Crimson Cinema Accent Rule */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0A4DA2] via-[#F5B731] to-[#C8102E]" />

      <div className="site-container py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href="/" className="shrink-0 group">
            <img
              src={BRAND.logoPath}
              alt={`${BRAND.name} (${BRAND.banglaName})`}
              className="h-14 w-14 object-contain drop-shadow-[0_0_16px_rgba(29,111,232,0.45)] group-hover:scale-105 transition-transform"
            />
          </Link>

          <div className="space-y-1.5">
            <p className="font-display-bn text-lg font-black text-white">
              {BRAND.name} · {BRAND.banglaName}
            </p>
            <p className="text-xs font-semibold text-[#F5B731] tracking-wide">
              {BRAND.tagline}
            </p>
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
              <span>{BRAND.editorName}</span>
              <span className="opacity-40">|</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#3b82f6]" />
                {BRAND.address}
              </span>
              <span className="opacity-40">|</span>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#F5B731]" />
                {BRAND.email}
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:border-[#F5B731] hover:text-[#F5B731] px-3.5 py-1.5 text-xs font-bold transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>এডিটরিয়াল ডেস্ক</span>
          </Link>
          <Link
            href="/rss.xml"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 hover:border-[#3b82f6] hover:text-[#3b82f6] px-3.5 py-1.5 text-xs font-bold transition-colors"
          >
            <Rss className="h-3.5 w-3.5" />
            <span>RSS</span>
          </Link>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0A4DA2] transition-colors"
          >
            <FacebookIcon className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/tube"
            aria-label="ভিডিও থিয়েটার"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#C8102E] transition-colors"
          >
            <YouTubeIcon className="h-4 w-4" />
          </Link>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(BRAND.banglaName)}&url=${encodeURIComponent(SITE_URL)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-[#070913] transition-colors"
          >
            <TwitterIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom Legal & Sitemap Bar */}
      <div className="border-t border-white/10 bg-[#04050b]">
        <div className="site-container py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-slate-400">
          <p>
            © সর্বস্বত্ব সংরক্ষিত ২০২৬ · {BRAND.banglaName} ({BRAND.name})
          </p>
          <nav
            aria-label="ফুটার লিংক"
            className="flex flex-wrap justify-center gap-x-4 gap-y-1.5"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#F5B731] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Unobstructed Floating Scroll-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="উপরে ফিরে যান"
        className={`fixed bottom-16 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#0A4DA2] hover:bg-[#C8102E] text-white shadow-lg ring-1 ring-[#F5B731]/50 transition-all duration-200 ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
