export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://btimes-news.vercel.app")
).replace(/\/+$/, "");

export const BRAND = {
  name: "btimes",
  shortName: "btimes",
  banglaName: "বিটাইমস",
  domainLabel: "btimes",
  tagline: "সিনেমা · তারকা · ওটিটি · নাটক · সংগীত",
  description:
    "বিটাইমস (btimes) — শুধুই বিনোদন: ঢালিউড, টলিউড, বলিউড, হলিউড, নাটক, ওটিটি, কে-ড্রামা, সংগীত, তারকা, রিভিউ, বক্স অফিস ও মাল্টিমিডিয়া বিনোদনের রঙিন ও প্রিমিয়াম অনলাইন ম্যাগাজিন।",
  publisher: "বিটাইমস এন্টারটেইনমেন্ট মিডিয়া",
  editorName: "সম্পাদকমণ্ডলী, বিটাইমস",
  address: "ঢাকা, বাংলাদেশ",
  email: "editor@btimes.news",
  logoPath: "/images/btimes-logo.png",
  emblemPath: "/images/btimes-icon.png",
  ogImagePath: "/images/btimes-og.png",
  sapphire: "#0A4DA2",
  sapphireBright: "#1D6FE8",
  crimson: "#E11D48",
  gold: "#D97706",
  obsidian: "#070913",
};

function makePillar(accent, accentEnd, softBg, label) {
  return {
    accent,
    accentEnd,
    badgeBg: accent,
    softBg,
    gradient: `linear-gradient(135deg, ${accent}, ${accentEnd})`,
    label,
  };
}

export const PILLARS = {
  crimson: makePillar("#E11D48", "#F97316", "#FFF1F2", "বিনোদন"),
  sapphire: makePillar("#0A4DA2", "#2563EB", "#EFF6FF", "ঢালিউড"),
  teal: makePillar("#0D9488", "#06B6D4", "#F0FDFA", "টলিউড"),
  violet: makePillar("#7C3AED", "#EC4899", "#F5F3FF", "নাটক"),
  indigo: makePillar("#4F46E5", "#06B6D4", "#EEF2FF", "ওটিটি"),
  magenta: makePillar("#C026D3", "#F59E0B", "#FDF4FF", "বলিউড"),
  amber: makePillar("#D97706", "#E11D48", "#FFFBEB", "হলিউড"),
  berry: makePillar("#DB2777", "#7C3AED", "#FDF2F8", "কে-ওয়ার্ল্ড"),
  sunset: makePillar("#EA580C", "#F59E0B", "#FFF7ED", "সংগীত"),
  fuchsia: makePillar("#A21CAF", "#EC4899", "#FAE8FF", "তারকা"),
  cobalt: makePillar("#0284C7", "#6366F1", "#F0F9FF", "রিভিউ"),
  emerald: makePillar("#059669", "#D97706", "#ECFDF5", "বক্স অফিস"),
  ruby: makePillar("#BE123C", "#EA580C", "#FFF1F2", "শিল্পকলা"),
  purple: makePillar("#9333EA", "#F43F5E", "#FAF5FF", "গ্ল্যামার"),
  gold: makePillar("#D97706", "#F59E0B", "#FFFBEB", "কভার"),
};

const SLUG_PILLARS = {
  culture: "crimson",
  entertainment: "crimson",
  binodon: "crimson",
  dhallywood: "sapphire",
  tollywood: "teal",
  drama: "violet",
  natok: "violet",
  ott: "indigo",
  "web-series": "indigo",
  bollywood: "magenta",
  hollywood: "amber",
  "k-world": "berry",
  "k-drama": "berry",
  anime: "berry",
  music: "sunset",
  song: "sunset",
  celebrity: "fuchsia",
  star: "fuchsia",
  review: "cobalt",
  reviews: "cobalt",
  "box-office": "emerald",
  "stage-culture": "ruby",
  "art-culture": "ruby",
  theater: "ruby",
  "fashion-glam": "purple",
  fashion: "purple",
  awards: "gold",
  latest: "crimson",
  "latest-wire": "crimson",
  photostory: "amber",
  tube: "crimson",
  newstoday: "violet",
  archive: "cobalt",
};

export function getPillar(slug) {
  const key = SLUG_PILLARS[String(slug || "").toLowerCase()] || "sapphire";
  return PILLARS[key] || PILLARS.sapphire;
}

export function categoryDisplayName(slug, fallbackName = "বিনোদন") {
  if (fallbackName && String(fallbackName).trim()) {
    return String(fallbackName).trim();
  }
  const map = {
    culture: "বিনোদন",
    entertainment: "বিনোদন",
    binodon: "বিনোদন",
    dhallywood: "ঢালিউড",
    tollywood: "টলিউড",
    bollywood: "বলিউড",
    hollywood: "হলিউড",
    ott: "ওটিটি",
    drama: "নাটক ও টিভি",
    "k-world": "কে-ড্রামা ও এনিমে",
    music: "সংগীত",
    celebrity: "তারকা",
    review: "রিভিউ",
    "box-office": "বক্স অফিস",
    "stage-culture": "মঞ্চ ও শিল্পকলা",
    "art-culture": "মঞ্চ ও শিল্পকলা",
    "fashion-glam": "ফ্যাশন ও গ্ল্যামার",
    latest: "সর্বশেষ",
    photostory: "ফটো লুকবুক",
    tube: "ভিডিও থিয়েটার",
    newstoday: "আজকের বিনোদন",
    archive: "আর্কাইভ",
  };
  return map[String(slug || "").toLowerCase()] || "বিনোদন";
}

export function toBanglaDigits(value) {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value ?? "").replace(/\d/g, (d) => bn[Number(d)]);
}

export function formatUtilityDate(now = new Date()) {
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
  } catch {
    return "";
  }
}

export function formatRelativeBanglaTime(isoString) {
  if (!isoString) return "";
  const ts = new Date(isoString).getTime();
  if (Number.isNaN(ts)) return "";
  const diffMin = Math.floor((Date.now() - ts) / 60000);
  if (diffMin < 1) return "এইমাত্র";
  if (diffMin < 60) return `${toBanglaDigits(diffMin)} মিনিট আগে`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${toBanglaDigits(diffHours)} ঘণ্টা আগে`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays <= 7) return `${toBanglaDigits(diffDays)} দিন আগে`;
  return new Date(ts).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    dateStyle: "long",
  });
}

export function formatBanglaDateTime(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      dateStyle: "full",
      timeStyle: "short",
    }).format(d);
  } catch {
    return d.toLocaleDateString("bn-BD", { timeZone: "Asia/Dhaka" });
  }
}
