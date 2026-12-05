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
    "বিটাইমস (btimes) — শুধুই বিনোদন: ঢালিউড, টলিউড, বলিউড, হলিউড, নাটক, ওটিটি, সংগীত, তারকা-জীবন, সিনেমা রিভিউ ও মাল্টিমিডিয়া বিনোদনের প্রিমিয়াম অনলাইন ম্যাগাজিন।",
  publisher: "বিটাইমস এন্টারটেইনমেন্ট মিডিয়া",
  editorName: "সম্পাদকমণ্ডলী, বিটাইমস",
  address: "ঢাকা, বাংলাদেশ",
  email: "editor@btimes.news",
  logoPath: "/images/btimes-logo.png",
  emblemPath: "/images/btimes-icon.png",
  ogImagePath: "/images/btimes-og.png",
  sapphire: "#0A4DA2",
  sapphireBright: "#1D6FE8",
  crimson: "#C8102E",
  gold: "#C9971A",
  obsidian: "#070913",
};

export const PILLARS = {
  sapphire: { accent: "#0A4DA2", badgeBg: "#0A4DA2", label: "বিনোদন" },
  crimson: { accent: "#C8102E", badgeBg: "#C8102E", label: "স্পটলাইট" },
  gold: { accent: "#B8860B", badgeBg: "#B8860B", label: "কভার" },
  slate: { accent: "#1E293B", badgeBg: "#1E293B", label: "ফিচার" },
};

const SLUG_PILLARS = {
  culture: "crimson",
  entertainment: "crimson",
  binodon: "crimson",
  dhallywood: "crimson",
  tollywood: "crimson",
  bollywood: "crimson",
  hollywood: "sapphire",
  ott: "sapphire",
  drama: "sapphire",
  "k-world": "sapphire",
  "k-drama": "sapphire",
  music: "gold",
  celebrity: "gold",
  review: "sapphire",
  "box-office": "crimson",
  "stage-culture": "gold",
  "art-culture": "gold",
  "fashion-glam": "gold",
  fashion: "gold",
  awards: "gold",
  latest: "crimson",
  photostory: "gold",
  tube: "crimson",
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
