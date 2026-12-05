/**
 * Schema-matched entertainment showcase dataset for btimes (বিটাইমস).
 *
 * Auto-Replace Guarantee:
 * - Categories: As soon as the backend provides >= 4 entertainment categories,
 *   100% of demo categories automatically disappear.
 * - Articles (per category): As soon as any category has >= 3 real published
 *   articles in the backend, all demo articles in that category automatically
 *   disappear.
 * - Articles (global): As soon as the backend has >= 12 real published
 *   entertainment articles total, 100% of demo articles across the entire site
 *   automatically disappear.
 * - Real backend articles ALWAYS appear first and take precedence over demo data.
 */

export const DEMO_CATEGORY_AUTODELETE_THRESHOLD = 4;
export const DEMO_ARTICLE_PER_CATEGORY_AUTODELETE_THRESHOLD = 3;
export const DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD = 12;

export const DEMO_CATEGORIES = [
  { id: "demo-cat-culture", name: "বিনোদন", slug: "culture", subcategories: [], isDemo: true },
  { id: "demo-cat-dhallywood", name: "ঢালিউড", slug: "dhallywood", subcategories: [], isDemo: true },
  { id: "demo-cat-tollywood", name: "টলিউড", slug: "tollywood", subcategories: [], isDemo: true },
  { id: "demo-cat-drama", name: "নাটক ও টিভি", slug: "drama", subcategories: [], isDemo: true },
  { id: "demo-cat-ott", name: "ওটিটি", slug: "ott", subcategories: [], isDemo: true },
  { id: "demo-cat-bollywood", name: "বলিউড", slug: "bollywood", subcategories: [], isDemo: true },
  { id: "demo-cat-hollywood", name: "হলিউড", slug: "hollywood", subcategories: [], isDemo: true },
  { id: "demo-cat-k-world", name: "কে-ড্রামা ও এনিমে", slug: "k-world", subcategories: [], isDemo: true },
  { id: "demo-cat-music", name: "সংগীত", slug: "music", subcategories: [], isDemo: true },
  { id: "demo-cat-celebrity", name: "তারকা", slug: "celebrity", subcategories: [], isDemo: true },
  { id: "demo-cat-review", name: "রিভিউ", slug: "review", subcategories: [], isDemo: true },
  { id: "demo-cat-box-office", name: "বক্স অফিস", slug: "box-office", subcategories: [], isDemo: true },
  { id: "demo-cat-stage-culture", name: "মঞ্চ ও শিল্পকলা", slug: "stage-culture", subcategories: [], isDemo: true },
  { id: "demo-cat-fashion-glam", name: "ফ্যাশন ও গ্ল্যামার", slug: "fashion-glam", subcategories: [], isDemo: true },
];

const DEMO_PHOTOS_GALLERY = [
  { image: "/images/demo/photostory-redcarpet.jpg", caption: "আন্তর্জাতিক চলচ্চিত্র উৎসবের লাল গালিচায় আলোর ঝলকানি" },
  { image: "/images/demo/dhallywood-premiere.jpg", caption: "সন্ধ্যায় গ্র্যান্ড প্রিমিয়ার হলের বাইরে উৎসবমুখর দর্শক ও অতিথিরা" },
  { image: "/images/demo/bollywood-gala.jpg", caption: "পুরস্কার সন্ধ্যার মূল মঞ্চে সোনালি আলোকসজ্জা" },
  { image: "/images/demo/celebrity-portrait.jpg", caption: "সেরা চলচ্চিত্র সম্মাননা ট্রফি ও এডিটরিয়াল স্টুডিও সেটআপ" },
];

function makeDemoArticle({
  slug,
  title,
  subtitle,
  category,
  categoryLabel,
  image,
  imageCaption,
  author,
  hoursAgo,
  views,
  isLive = false,
  photos = [],
  aiSummary,
  content,
}) {
  const dateObj = new Date(Date.now() - hoursAgo * 3600 * 1000);
  const publishedISO = dateObj.toISOString();
  const publicationDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(dateObj);
  const publishedAt = new Intl.DateTimeFormat("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(dateObj);

  return {
    id: slug,
    slug,
    title,
    subtitle,
    category,
    categoryLabel,
    image,
    imageCaption: imageCaption || title,
    author: author || "বিটাইমস বিনোদন ডেস্ক",
    publishedAt,
    publishedISO,
    publicationDate,
    content,
    aiSummary: aiSummary || subtitle,
    audioUrl: "",
    audioStatus: "",
    videoUrl: "",
    photos,
    districts: [],
    views,
    isLive,
    isDemo: true,
  };
}

export const DEMO_ARTICLES = [
  // 1. ঢালিউড (dhallywood)
  makeDemoArticle({
    slug: "demo-dhallywood-multiplex-festival-season",
    title: "মাল্টিপ্লেক্সে বাংলা সিনেমার জয়জয়কার: উৎসবের মৌসুমে রেকর্ড অগ্রিম টিকিট",
    subtitle: "বড় বাজেটের তিনটি বাণিজ্যিক চলচ্চিত্র মুক্তির আগেই দেশের শীর্ষ মাল্টিপ্লেক্সগুলোতে প্রথম সপ্তাহের প্রায় সব শো হাউসফুল।",
    category: "dhallywood",
    categoryLabel: "ঢালিউড",
    image: "/images/demo/dhallywood-premiere.jpg",
    imageCaption: "গ্র্যান্ড প্রিমিয়ার নাইটে সিনেমা হলের উৎসবমুখর পরিবেশ",
    author: "সিনেমা প্রতিবেদক, বিটাইমস",
    hoursAgo: 2,
    views: 4820,
    isLive: true,
    photos: DEMO_PHOTOS_GALLERY,
    aiSummary: "নতুন উৎসব মৌসুমে আধুনিক সাউন্ড, বিগ-স্ক্রিন ভিজ্যুয়াল ও শক্তিশালী গল্পের কারণে বাংলা সিনেমায় দর্শকের আগ্রহ বহুগুণ বেড়েছে।",
    content: [
      "দেশের সিনেমাপ্রেমীদের মধ্যে আবারও ফিরে এসেছে বড় পর্দার উৎসবমুখর আমেজ। আসন্ন উৎসবের মৌসুমকে সামনে রেখে ঢালিউডের একাধিক বড় বাজেটের চলচ্চিত্র মুক্তির আগেই অগ্রিম টিকিট বিক্রিতে নতুন মাইলফলক স্পর্শ করেছে।",
      "রাজধানী ঢাকা, চট্টগ্রাম, সিলেট ও রাজশাহীর শীর্ষ মাল্টিপ্লেক্সগুলোর তথ্য অনুযায়ী, প্রথম তিন দিনের প্রাইম-টাইম শোগুলোর অধিকাংশ টিকিট অনলাইনে উন্মুক্ত করার কয়েক ঘণ্টার মধ্যেই শেষ হয়ে গেছে।",
      "প্রদর্শক ও নির্মাতাদের মতে, আন্তর্জাতিক মানের কালার গ্রেডিং, ডলবি অ্যাটমস সাউন্ড ডিজাইন এবং সমকালীন মৌলিক গল্পের সমন্বয় তরুণ দর্শকদের আবারও প্রেক্ষাগৃহে ফিরিয়ে এনেছে।",
      "চলচ্চিত্র বিশ্লেষকরা বলছেন, বছরজুড়ে নিয়মিত মানসম্পন্ন ছবি মুক্তি অব্যাহত থাকলে ঢালিউডের বক্স অফিস নতুন উচ্চতায় পৌঁছাবে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-dhallywood-international-coproduction-wave",
    title: "আন্তর্জাতিক কো-প্রোডাকশনে ঢালিউড: ইউরোপ ও এশিয়ার উৎসবে নতুন বাংলা ছবি",
    subtitle: "স্বাধীন ধারার নির্মাতাদের পাশাপাশি মূলধারার প্রযোজনা প্রতিষ্ঠানগুলোও এখন বিশ্ববাজার লক্ষ্য করে সিনেমা নির্মাণ করছে।",
    category: "dhallywood",
    categoryLabel: "ঢালিউড",
    image: "/images/demo/photostory-redcarpet.jpg",
    author: "চলচ্চিত্র ডেস্ক, বিটাইমস",
    hoursAgo: 7,
    views: 3190,
    content: [
      "বাংলাদেশের চলচ্চিত্র শিল্প এখন আর কেবল স্থানীয় প্রেক্ষাগৃহে সীমাবদ্ধ নেই। ইউরোপ, উত্তর আমেরিকা ও দক্ষিণ-পূর্ব এশিয়ার প্রযোজনা প্রতিষ্ঠানের সঙ্গে যৌথভাবে একাধিক পূর্ণদৈর্ঘ্য চলচ্চিত্র নির্মিত হচ্ছে।",
      "বিদেশি চলচ্চিত্র উৎসবের প্রজেক্ট মার্কেটে বাংলাদেশি চিত্রনাট্যগুলো প্রশংসা কুড়াচ্ছে এবং আন্তর্জাতিক পরিবেশকদের দৃষ্টি আকর্ষণ করছে।",
      "সংশ্লিষ্টরা মনে করেন, এই কো-প্রোডাকশন ধারা টেকনিক্যাল দক্ষতা বিনিময় ও বৈশ্বিক ডিস্ট্রিবিউশনের নতুন দুয়ার খুলে দিচ্ছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-dhallywood-cinematography-craft-spotlight",
    title: "নতুন প্রজন্মের সিনেমাটোগ্রাফি: ঢালিউডের ভিজ্যুয়াল ভাষায় নীরব বিপ্লব",
    subtitle: "অ্যানামরফিক লেন্স, প্রাকৃতিক আলো এবং নিখুঁত সেট ডিজাইনে বদলে যাচ্ছে বাংলা সিনেমার পর্দার সৌন্দর্য।",
    category: "dhallywood",
    categoryLabel: "ঢালিউড",
    image: "/images/demo/drama-studio.jpg",
    author: "শিল্প ও সিনেমা ডেস্ক",
    hoursAgo: 15,
    views: 2410,
    content: [
      "গত কয়েক বছরে বাংলা চলচ্চিত্রের দৃশ্যকল্পে চোখে পড়ার মতো নান্দনিক পরিবর্তন এসেছে। তরুণ সিনেমাটোগ্রাফাররা আধুনিক ক্যামেরা প্রযুক্তি ও প্রাকৃতিক আলোর ব্যবহারে আন্তর্জাতিক মানের ফ্রেম তৈরি করছেন।",
      "অ্যাকশন সিকোয়েন্স থেকে শুরু করে ঘরোয়া আবেগঘন দৃশ্য—প্রতিটি শটে গল্প বলার ধরন এখন অনেক বেশি পরিণত ও সংযত।",
    ],
  }),

  // 2. ওটিটি (ott)
  makeDemoArticle({
    slug: "demo-ott-noir-thriller-series-premiere",
    title: "রাতের ঢাকার রহস্য নিয়ে আসছে ছয় পর্বের নিও-নয়্যার ওটিটি থ্রিলার",
    subtitle: "বৃষ্টির শহরের গোয়েন্দা আখ্যান ও মনস্তাত্ত্বিক টানাপোড়েন নিয়ে নির্মিত নতুন ওয়েব সিরিজটির টিজার ইতিমধ্যেই আলোচনায়।",
    category: "ott",
    categoryLabel: "ওটিটি",
    image: "/images/demo/ott-thriller.jpg",
    imageCaption: "নতুন নিও-নয়্যার ওয়েব থ্রিলারের আবহ ও দৃশ্যকল্প",
    author: "ওটিটি ও স্ট্রিমিং ডেস্ক",
    hoursAgo: 3,
    views: 4390,
    isLive: true,
    aiSummary: "সিনেমাটিক আবহ, শক্তিশালী অভিনয়শিল্পী ও রহস্যময় চিত্রনাট্য নিয়ে নতুন বাংলা ওয়েব সিরিজটি স্ট্রিমিং দর্শকদের আগ্রহের কেন্দ্রে রয়েছে।",
    content: [
      "বাংলা ওটিটি প্ল্যাটফর্মে ক্রাইম ও মনস্তাত্ত্বিক থ্রিলারের জনপ্রিয়তা তুঙ্গে। সেই ধারাবাহিকতায় ছয় পর্বের নতুন একটি নিও-নয়্যার ওয়েব সিরিজ মুক্তির ঘোষণা এসেছে।",
      "পুরান ঢাকা ও রাতের মহানগরীর বৃষ্টিভেজা অলিগলিতে চিত্রায়িত এই সিরিজে দর্শক পাবেন টানটান সাসপেন্স ও স্তরবিন্যস্ত চরিত্রায়ণ।",
      "নির্মাতা জানিয়েছেন, প্রতিটি পর্ব এমনভাবে সাজানো হয়েছে যেন দর্শক শেষ মুহূর্ত পর্যন্ত রহস্যের জট খুলতে মগ্ন থাকেন।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-ott-global-subtitles-bangla-originals",
    title: "বিদেশি সাবটাইটেল ও ডাবিংয়ে বাংলা ওয়েব কনটেন্টের বিশ্বযাত্রা",
    subtitle: "প্রবাসী দর্শকদের পাশাপাশি অ-বাঙালি স্ট্রিমিং দর্শকদের মধ্যেও বাড়ছে বাংলা অরিজিনাল সিরিজের জনপ্রিয়তা।",
    category: "ott",
    categoryLabel: "ওটিটি",
    image: "/images/demo/hollywood-imax.jpg",
    author: "ডিজিটাল বিনোদন ডেস্ক",
    hoursAgo: 11,
    views: 2870,
    content: [
      "বহুভাষিক সাবটাইটেল ও উন্নত সাউন্ড মিক্সিংয়ের ফলে বাংলা ওয়েব সিরিজগুলো এখন দেশের গণ্ডি পেরিয়ে আন্তর্জাতিক স্ট্রিমিং চার্টেও জায়গা করে নিচ্ছে।",
      "বিশেষ করে সমকালীন সামাজিক থ্রিলার ও সাহিত্যনির্ভর মিনি-সিরিজগুলোর দর্শকসংখ্যা গত এক বছরে উল্লেখযোগ্য হারে বৃদ্ধি পেয়েছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-ott-anthology-directors-lineup",
    title: "চার নির্মাতার অ্যান্থোলজি প্রজেক্ট: এক পর্দায় চার ভিন্ন জীবনের গল্প",
    subtitle: "আধুনিক শহুরে সম্পর্কের সূক্ষ্ম অনুভূতি নিয়ে নির্মিত অ্যান্থোলজি ফিল্মটি মুক্তি পাচ্ছে আগামী মাসে।",
    category: "ott",
    categoryLabel: "ওটিটি",
    image: "/images/demo/drama-studio.jpg",
    author: "ওটিটি ডেস্ক, বিটাইমস",
    hoursAgo: 21,
    views: 1960,
    content: [
      "দেশের চারজন প্রশংসিত তরুণ নির্মাতা একত্রিত হয়ে নির্মাণ করেছেন চার গল্পের একটি বিশেষ ওটিটি অ্যান্থোলজি।",
      "প্রতিটি গল্প আলাদা স্বাদের হলেও শহরের একাকীত্ব, আশা ও ভালোবাসার সুতোয় সবকটি পর্ব বাঁধা পড়েছে।",
    ],
  }),

  // 3. নাটক ও টিভি (drama)
  makeDemoArticle({
    slug: "demo-drama-prime-time-family-stories-return",
    title: "টিভি নাটকে ফিরছে পারিবারিক ও সাহিত্যনির্ভর গল্পের সোনালি আবহ",
    subtitle: "চটুল হাস্যরসের বাইরে বেরিয়ে গভীর সংলাপ ও সংবেদনশীল অভিনয়ের নাটকগুলোই এখন দর্শকের প্রথম পছন্দ।",
    category: "drama",
    categoryLabel: "নাটক ও টিভি",
    image: "/images/demo/drama-studio.jpg",
    author: "নাটক ও টেলিভিশন ডেস্ক",
    hoursAgo: 4,
    views: 3650,
    content: [
      "টেলিভিশন ও ডিজিটাল প্ল্যাটফর্মে সম্প্রচারিত বাংলা নাটকে আবারও জোরালোভাবে ফিরে আসছে সাহিত্যনির্ভর ও পারিবারিক আবহের গল্প।",
      "দর্শকদের প্রতিক্রিয়া বিশ্লেষণে দেখা যাচ্ছে, বাস্তবধর্মী চরিত্র, পরিমিত আবহসংগীত এবং আবেগঘন চিত্রনাট্যের নাটকগুলোই দীর্ঘমেয়াদে সবচেয়ে বেশি আলোচিত হচ্ছে।",
      "অভিনয়শিল্পীরাও এখন সংখ্যার চেয়ে মানসম্মত চিত্রনাট্য ও প্রস্তুতিমূলক মহড়াকে বেশি গুরুত্ব দিচ্ছেন।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-drama-stage-actors-screen-craft",
    title: "মঞ্চ থেকে পর্দায়: থিয়েটার কর্মীদের অভিনয়ে সমৃদ্ধ হচ্ছে সমকালীন নাটক",
    subtitle: "নিয়মিত মঞ্চচর্চা ও উচ্চারণ-দক্ষতার কারণে নতুন প্রজন্মের থিয়েটার শিল্পীরা নজর কাড়ছেন নির্মাতাদের।",
    category: "drama",
    categoryLabel: "নাটক ও টিভি",
    image: "/images/demo/bollywood-gala.jpg",
    author: "মঞ্চ ও টিভি প্রতিবেদক",
    hoursAgo: 14,
    views: 2180,
    content: [
      "মঞ্চনাটকের দীর্ঘ অনুশীলন যে ক্যামেরার সামনেও একজন অভিনেতাকে অনন্য করে তোলে, তা আবারও প্রমাণ করছেন তরুণ থিয়েটারকর্মীরা।",
      "সংলাপ প্রক্ষেপণ, চরিত্রের সূক্ষ্ম অভিব্যক্তি এবং দলগত সমন্বয়ে তাঁরা পর্দার নাটকে নতুন প্রাণ সঞ্চার করছেন।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-drama-festival-telefilm-shooting-diary",
    title: "বিশেষ টেলিফিল্মের শুটিং ডায়েরি: লোকেশন ও শিল্প নির্দেশনায় নতুনত্ব",
    subtitle: "স্টুডিও সেটের পাশাপাশি ঐতিহ্যবাহী স্থাপনায় দৃশ্যধারণ করা হচ্ছে আসন্ন উৎসবের একাধিক টেলিফিল্ম।",
    category: "drama",
    categoryLabel: "নাটক ও টিভি",
    image: "/images/demo/dhallywood-premiere.jpg",
    author: "বিটাইমস নাটক ডেস্ক",
    hoursAgo: 26,
    views: 1740,
    content: [
      "উৎসবের বিশেষ টেলিফিল্ম নির্মাণে এখন প্রি-প্রোডাকশন ও শিল্প নির্দেশনায় বাড়তি সময় দেওয়া হচ্ছে।",
      "সিনেমাটিক লাইটিং ও প্রাকৃতিক লোকেশনের ব্যবহারে ছোট পর্দার কাজগুলোও এখন বড় পর্দার অনুভূতি দিচ্ছে।",
    ],
  }),

  // 4. বলিউড (bollywood)
  makeDemoArticle({
    slug: "demo-bollywood-grand-awards-gala-highlights",
    title: "মুম্বাইয়ে জমকালো পুরস্কার সন্ধ্যা: সোনালি মঞ্চে সেরা সিনেমা ও শিল্পীদের সম্মাননা",
    subtitle: "রেড কার্পেট ফ্যাশন, লাইভ পারফরম্যান্স ও বছরের সেরা চলচ্চিত্রগুলোর জয়গানে মুখরিত হয়ে উঠেছিল বলিউডের সবচেয়ে বড় রাত।",
    category: "bollywood",
    categoryLabel: "বলিউড",
    image: "/images/demo/bollywood-gala.jpg",
    author: "বলিউড ডেস্ক, বিটাইমস",
    hoursAgo: 5,
    views: 4110,
    photos: DEMO_PHOTOS_GALLERY,
    content: [
      "জাঁকজমকপূর্ণ আলোকসজ্জা, সোনালি মঞ্চ ও তারকাদের ঝলমলে উপস্থিতিতে সম্পন্ন হলো বছরের অন্যতম প্রতীক্ষিত চলচ্চিত্র পুরস্কার আসর।",
      "এবারের আসরে বাণিজ্যিক সফলতার পাশাপাশি সমালোচকদের প্রশংসিত কনটেন্ট-নির্ভর সিনেমাগুলোও শীর্ষ পুরস্কার জিতে নিয়েছে।",
      "পুরস্কার প্রদানের ফাঁকে ফাঁকে ক্লাসিক হিন্দি ছবির গানে লাইভ অর্কেস্ট্রা ও নৃত্য পরিবেশনা দর্শকদের মুগ্ধ করে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-bollywood-pan-india-musical-epic",
    title: "প্যান-ইন্ডিয়া মিউজিক্যাল এপিক: বড় পর্দায় ঐতিহাসিক প্রেমকাহিনির প্রত্যাবর্তন",
    subtitle: "রাজকীয় সেট, ধ্রুপদী সংগীত ও বিশাল ক্যানভাসে নির্মিত নতুন চলচ্চিত্রটি বছরের অন্যতম বড় মুক্তি হতে চলেছে।",
    category: "bollywood",
    categoryLabel: "বলিউড",
    image: "/images/demo/celebrity-portrait.jpg",
    author: "আন্তর্জাতিক বিনোদন ডেস্ক",
    hoursAgo: 17,
    views: 2920,
    content: [
      "অ্যাকশন সিনেমার দাপটের মাঝেও বলিউডে আবারও বড় পরিসরে ফিরছে সংগীতনির্ভর ঐতিহাসিক প্রেমের গল্প।",
      "নির্মাতারা জানিয়েছেন, ছবির আবহসংগীত ও গানগুলো লাইভ সিম্ফনি অর্কেস্ট্রায় রেকর্ড করা হয়েছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-bollywood-indie-cinema-boxoffice-surprise",
    title: "স্বল্প বাজেটের গল্পনির্ভর ছবির চমক: দর্শকের মুখে মুখে প্রশংসা",
    subtitle: "কোনো বড় তারকা ছাড়াই শুধু শক্তিশালী চিত্রনাট্যের জোরেই প্রেক্ষাগৃহে দীর্ঘদিন ধরে চলছে নতুন হিন্দি ছবি।",
    category: "bollywood",
    categoryLabel: "বলিউড",
    image: "/images/demo/photostory-redcarpet.jpg",
    author: "বলিউড প্রতিবেদক",
    hoursAgo: 29,
    views: 2150,
    content: [
      "বক্স অফিসে বড় বাজেটের সিনেমার পাশাপাশি ছোট বাজেটের মৌলিক গল্পও যে দারুণ সাড়া ফেলতে পারে, তার নতুন উদাহরণ তৈরি হয়েছে।",
      "দর্শকদের ওয়ার্ড-অব-মাউথ প্রচারণায় দ্বিতীয় সপ্তাহে ছবির শো সংখ্যা দ্বিগুণেরও বেশি বাড়ানো হয়েছে।",
    ],
  }),

  // 5. হলিউড (hollywood)
  makeDemoArticle({
    slug: "demo-hollywood-imax-scifi-spectacle-preview",
    title: "হলিউডে আইম্যাক্স বিপ্লব: ৭০ এমএম ফরম্যাটে আসছে বছরের সবচেয়ে বড় সাই-ফাই এপিক",
    subtitle: "বাস্তব সেট, প্র্যাকটিক্যাল ইফেক্ট ও বিশাল আইম্যাক্স পর্দার অভিজ্ঞতা নিয়ে বিশ্বজুড়ে সিনেমাপ্রেমীদের উন্মাদনা।",
    category: "hollywood",
    categoryLabel: "হলিউড",
    image: "/images/demo/hollywood-imax.jpg",
    author: "হলিউড ও বিশ্ব সিনেমা ডেস্ক",
    hoursAgo: 6,
    views: 3890,
    content: [
      "ডিজিটাল স্ট্রিমিংয়ের যুগেও বড় পর্দার জাদুকে নতুন মাত্রায় নিয়ে যাচ্ছে হলিউডের আসন্ন ৭০ এমএম আইম্যাক্স সায়েন্স ফিকশন চলচ্চিত্র।",
      "অতিরিক্ত সিজিআইয়ের বদলে বাস্তব লোকেশন ও নিখুঁত সাউন্ড ডিজাইনের ওপর জোর দেওয়ায় প্রিভিউ শোগুলোতে সমালোচকদের উচ্ছ্বসিত প্রশংসা মিলেছে।",
      "বিশ্বের শীর্ষ থিয়েটার চেইনগুলো ইতিমধ্যেই বিশেষ মধ্যরাতের প্রিমিয়ার শো ঘোষণা করেছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-hollywood-awards-season-frontrunners",
    title: "অস্কার ও গোল্ডেন গ্লোব মৌসুম: সমালোচকদের তালিকায় এগিয়ে কোন পাঁচ চলচ্চিত্র",
    subtitle: "উৎসব প্রিমিয়ার শেষে আন্তর্জাতিক চলচ্চিত্র সমালোচকদের প্রাথমিক পূর্বাভাসে উঠে এসেছে পাঁচটি ব্যতিক্রমী নাম।",
    category: "hollywood",
    categoryLabel: "হলিউড",
    image: "/images/demo/celebrity-portrait.jpg",
    author: "বিশ্ব সিনেমা প্রতিবেদক",
    hoursAgo: 19,
    views: 2630,
    content: [
      "ভেনিস, টরন্টো ও নিউইয়র্ক চলচ্চিত্র উৎসবের পর্দা নামার পরপরই জমে উঠেছে বিশ্ব চলচ্চিত্রের অ্যাওয়ার্ড মৌসুম।",
      "জীবনীভিত্তিক ড্রামা থেকে শুরু করে কাব্যিক আন্তর্জাতিক চলচ্চিত্র—এবারের দৌড়ে বৈচিত্র্য আগের যেকোনো সময়ের চেয়ে বেশি।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-hollywood-soundtrack-composers-renaissance",
    title: "আবহসংগীতের জাদু: বিশ্ব সিনেমায় লাইভ অর্কেস্ট্রা স্কোরের প্রত্যাবর্তন",
    subtitle: "দর্শকের আবেগ ছুঁয়ে যেতে হলিউডের শীর্ষ সুরকাররা আবারও ঝুঁকছেন অ্যাকুস্টিক ও ক্লাসিক্যাল বাদ্যযন্ত্রে।",
    category: "hollywood",
    categoryLabel: "হলিউড",
    image: "/images/demo/music-concert.jpg",
    author: "হলিউড ডেস্ক, বিটাইমস",
    hoursAgo: 31,
    views: 1890,
    content: [
      "বড় পর্দার অভিজ্ঞতাকে অবিস্মরণীয় করতে ব্যাকগ্রাউন্ড স্কোরের ভূমিকা অপরিসীম। সাম্প্রতিক একাধিক ব্লকবাস্টার ছবিতে বিশাল অর্কেস্ট্রার সুর আলাদাভাবে প্রশংসিত হয়েছে।",
    ],
  }),

  // 6. সংগীত (music)
  makeDemoArticle({
    slug: "demo-music-dhaka-open-air-concert-night",
    title: "ঢাকার উন্মুক্ত মঞ্চে ব্যান্ড ও অ্যাকুস্টিক সংগীতের জাদুকরী রাত",
    subtitle: "হাজারো তরুণ শ্রোতার কোরাস আর বর্ণিল আলোকসজ্জায় জমে উঠেছিল মৌসুমের সবচেয়ে বড় লাইভ কনসার্ট।",
    category: "music",
    categoryLabel: "সংগীত",
    image: "/images/demo/music-concert.jpg",
    imageCaption: "রাতের ওপেন-এয়ার কনসার্ট মঞ্চে আলোর খেলা ও সংগীত পরিবেশনা",
    author: "সংগীত ডেস্ক, বিটাইমস",
    hoursAgo: 5,
    views: 3940,
    isLive: true,
    content: [
      "সন্ধ্যার পর থেকেই সংগীতপ্রেমীদের পদচারণায় মুখর হয়ে ওঠে কনসার্ট প্রাঙ্গণ। জনপ্রিয় ব্যান্ড ও স্বাধীন ধারার শিল্পীদের পরিবেশনায় রাতজুড়ে ছিল গানের উন্মাদনা।",
      "ক্লাসিক বাংলা রকের পাশাপাশি লোকসংগীতের আধুনিক ফিউশন পরিবেশনা শ্রোতাদের তুমুল করতালিতে সিক্ত হয়।",
      "আয়োজকরা জানান, শীত মৌসুমজুড়ে দেশের বিভিন্ন বিভাগীয় শহরেও একই ধারার লাইভ মিউজিক ফেস্টিভ্যাল আয়োজনের পরিকল্পনা রয়েছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-music-indie-folk-fusion-streaming-charts",
    title: "স্ট্রিমিং চার্টে ইন্ডি ফোক ও আধুনিক বাংলা গানের নতুন জোয়ার",
    subtitle: "ঘরোয়া স্টুডিও থেকে তৈরি তরুণ শিল্পীদের মৌলিক গানগুলো কোটি শ্রোতার প্লেলিস্টে জায়গা করে নিচ্ছে।",
    category: "music",
    categoryLabel: "সংগীত",
    image: "/images/demo/drama-studio.jpg",
    author: "সংগীত প্রতিবেদক",
    hoursAgo: 18,
    views: 2540,
    content: [
      "মূলধারার চলচ্চিত্রের গানের পাশাপাশি স্বাধীন ধারার বাংলা গান এখন ডিজিটাল মিউজিক প্ল্যাটফর্মগুলোতে দুর্দান্ত সাড়া পাচ্ছে।",
      "সহজ কথা, মাটির সুর ও আধুনিক সাউন্ড অ্যারেঞ্জমেন্টের মেলবন্ধন শ্রোতাদের কাছে নতুন আবেদন তৈরি করেছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-music-vinyl-acoustic-sessions-revival",
    title: "আনপ্লাগড অ্যাকুস্টিক সেশন: বিশুদ্ধ সুরে ফিরছেন সংগীতপ্রেমীরা",
    subtitle: "কোনো ভারী ইলেকট্রনিক ইফেক্ট ছাড়াই লাইভ স্টুডিও রেকর্ডিং সিরিজগুলো জনপ্রিয়তা পাচ্ছে অনলাইনে।",
    category: "music",
    categoryLabel: "সংগীত",
    image: "/images/demo/music-concert.jpg",
    author: "বিটাইমস মিউজিক ডেস্ক",
    hoursAgo: 32,
    views: 1820,
    content: [
      "লাইভ গিটার, পিয়ানো ও কণ্ঠের স্বাভাবিক আবেগ ধরে রাখা আনপ্লাগড সেশনগুলো এখন সংগীতানুরাগীদের বিশেষ আগ্রহের জায়গা।",
    ],
  }),

  // 7. তারকা (celebrity)
  makeDemoArticle({
    slug: "demo-celebrity-red-carpet-couture-lookbook",
    title: "রেড কার্পেট ফ্যাশন লুকবুক: গালা নাইটে দেশীয় তাঁত ও মডার্ন গাউনের অনন্য ফিউশন",
    subtitle: "ঐতিহ্যবাহী জামদানি-মসলিনের আভিজাত্যের সাথে সমকালীন ডিজাইনের মেলবন্ধনে নজর কেড়েছেন তারকারা।",
    category: "celebrity",
    categoryLabel: "তারকা",
    image: "/images/demo/photostory-redcarpet.jpg",
    author: "ফ্যাশন ও তারকা ডেস্ক",
    hoursAgo: 8,
    views: 3480,
    photos: DEMO_PHOTOS_GALLERY,
    content: [
      "আন্তর্জাতিক ও দেশীয় পুরস্কার সন্ধ্যার লাল গালিচায় এখন তারকাদের পোশাকে উঠে আসছে বাংলাদেশের সমৃদ্ধ বয়নশিল্প।",
      "শীর্ষ ডিজাইনারদের তৈরি সোনালি ও মিডনাইট ব্লু রঙের আধুনিক কাটিংয়ের পোশাকগুলো সামাজিক মাধ্যমে ফ্যাশনপ্রেমীদের প্রশংসা কুড়াচ্ছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-celebrity-behind-the-scenes-prep",
    title: "চরিত্রের প্রয়োজনে দীর্ঘ প্রস্তুতি: নতুন ধারার মেথড অ্যাক্টিংয়ে তারকারা",
    subtitle: "আঞ্চলিক উচ্চারণ, শারীরিক রূপান্তর ও মাসের পর মাস মহড়ার মধ্য দিয়ে পর্দায় আসছেন অভিনয়শিল্পীরা।",
    category: "celebrity",
    categoryLabel: "তারকা",
    image: "/images/demo/celebrity-portrait.jpg",
    author: "তারকা ও সাক্ষাৎকার ডেস্ক",
    hoursAgo: 20,
    views: 2710,
    content: [
      "একই সময়ে একাধিক কাজের বদলে এখন একটি শক্তিশালী চরিত্রের জন্য দীর্ঘ সময় ধরে প্রস্তুতি নিচ্ছেন জনপ্রিয় অভিনয়শিল্পীরা।",
      "নির্মাতাদের ভাষ্য অনুযায়ী, এই পেশাদারিত্ব বাংলা কনটেন্টের অভিনয়মানকে নতুন স্তরে নিয়ে যাচ্ছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-celebrity-charity-film-screening",
    title: "শিশুশিক্ষা ও শিল্পচর্চার পাশে তারকারা: বিশেষ চ্যারিটি চলচ্চিত্র প্রদর্শনী",
    subtitle: "পর্দার ব্যস্ততার বাইরেও সামাজিক উদ্যোগ ও তরুণ শিল্পীদের বৃত্তি কার্যক্রমে যুক্ত হচ্ছেন বিনোদন অঙ্গনের মুখেরা।",
    category: "celebrity",
    categoryLabel: "তারকা",
    image: "/images/demo/dhallywood-premiere.jpg",
    author: "বিটাইমস স্পটলাইট",
    hoursAgo: 35,
    views: 1930,
    content: [
      "বিনোদন অঙ্গনের জনপ্রিয় শিল্পী ও নির্মাতাদের উদ্যোগে রাজধানীতে আয়োজিত হলো একটি বিশেষ চ্যারিটি ফিল্ম স্ক্রিনিং।",
      "এই আয়োজন থেকে সংগৃহীত অর্থ তরুণ চলচ্চিত্র ও সংগীত শিক্ষার্থীদের বৃত্তি তহবিলে প্রদান করা হবে।",
    ],
  }),

  // 8. বিনোদন (culture) - supplements backend `culture` until backend adds >= 3 real `culture` articles
  makeDemoArticle({
    slug: "demo-culture-dhaka-international-film-festival-spotlight",
    title: "বিনোদন অঙ্গনে উৎসবের আবহ: দেশ-বিদেশের শতাধিক চলচ্চিত্র নিয়ে আন্তর্জাতিক আসর",
    subtitle: "প্রদর্শনী, মাস্টারক্লাস ও নির্মাতাদের আড্ডায় সপ্তাহজুড়ে মুখরিত থাকছে রাজধানীর শিল্পকলা ও প্রেক্ষাগৃহ।",
    category: "culture",
    categoryLabel: "বিনোদন",
    image: "/images/demo/photostory-redcarpet.jpg",
    author: "বিটাইমস বিনোদন ডেস্ক",
    hoursAgo: 9,
    views: 3720,
    photos: DEMO_PHOTOS_GALLERY,
    content: [
      "বিশ্ব চলচ্চিত্রের বৈচিত্র্যময় গল্প ও তরুণ নির্মাতাদের নতুন ভাষা উদযাপনে আবারও জমে উঠেছে আন্তর্জাতিক চলচ্চিত্র উৎসব।",
      "উৎসব জুড়ে পূর্ণদৈর্ঘ্য, স্বল্পদৈর্ঘ্য ও প্রামাণ্যচিত্র প্রদর্শনীর পাশাপাশি থাকছে সিনেমাটোগ্রাফি ও চিত্রনাট্য বিষয়ক বিশেষ মাস্টারক্লাস।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-culture-weekend-watchlist-editor-picks",
    title: "সাপ্তাহিক বিনোদন গাইড: এই সপ্তাহে সিনেমা হল ও ওটিটিতে দেখার মতো পাঁচ আয়োজন",
    subtitle: "থ্রিলার, রোমান্টিক ড্রামা ও লাইভ মিউজিক—ছুটির দিনের সেরা বিনোদন বাছাই করেছে বিটাইমস সম্পাদকমণ্ডলী।",
    category: "culture",
    categoryLabel: "বিনোদন",
    image: "/images/demo/ott-thriller.jpg",
    author: "সম্পাদকীয় বাছাই, বিটাইমস",
    hoursAgo: 16,
    views: 3110,
    content: [
      "সপ্তাহান্তের অবসরে কী দেখবেন তা নিয়ে দ্বিধায় থাকলে চোখ রাখতে পারেন বিটাইমসের কিউরেটেড ওয়াচলিস্টে।",
      "প্রেক্ষাগৃহের বড় মুক্তি থেকে শুরু করে ওটিটির নতুন মিনি-সিরিজ—সব ধরনের দর্শকের জন্যই থাকছে বাছাইকৃত সুপারিশ।",
    ],
  }),

  // 9. টলিউড (tollywood)
  makeDemoArticle({
    slug: "demo-tollywood-kolkata-winter-releases-lineup",
    title: "কলকাতার শীতের পর্দায় টলিউডের জমজমাট লাইনআপ: সাহিত্য থেকে থ্রিলার",
    subtitle: "নন্দন থেকে দক্ষিণ কলকাতার মাল্টিপ্লেক্স—বড়দিন ও শীতের মৌসুমে মুক্তির অপেক্ষায় একগুচ্ছ আলোচিত বাংলা ছবি।",
    category: "tollywood",
    categoryLabel: "টলিউড",
    image: "/images/demo/dhallywood-premiere.jpg",
    author: "টলিউড ডেস্ক, বিটাইমস",
    hoursAgo: 6,
    views: 3560,
    content: [
      "শীতের মৌসুম মানেই কলকাতার সিনেমাপাড়ায় বাড়তি উত্তেজনা। এবারের লাইনআপে গোয়েন্দা আখ্যান, পারিবারিক ড্রামা এবং সমকালীন নগরজীবনের গল্প—তিন ধারারই শক্তিশালী ছবি রয়েছে।",
      "দুই বাংলার দর্শকদের মধ্যে যৌথ প্রযোজনা ও সমসাময়িক টলিউড ওয়েব কনটেন্ট নিয়ে আগ্রহও চোখে পড়ার মতো বেড়েছে।",
      "প্রদর্শকদের আশা, শক্তিশালী সংগীত ও গল্পনির্ভর চিত্রনাট্যের জোরে এবারের শীতের বক্স অফিসে নতুন রেকর্ড গড়বে টলিউড।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-tollywood-bengali-detective-franchise-revival",
    title: "টলিউডে গোয়েন্দা ফ্র্যাঞ্চাইজির নতুন অধ্যায়: ক্লাসিক সাহিত্যের আধুনিক রূপান্তর",
    subtitle: "পুরনো কলকাতার আবহ আর আধুনিক সিনেমাটোগ্রাফির মেলবন্ধনে তৈরি হচ্ছে নতুন রহস্য-চলচ্চিত্র।",
    category: "tollywood",
    categoryLabel: "টলিউড",
    image: "/images/demo/ott-thriller.jpg",
    author: "টলিউড প্রতিবেদক",
    hoursAgo: 14,
    views: 2680,
    content: [
      "বাংলা সাহিত্যের জনপ্রিয় গোয়েন্দা চরিত্রগুলো আবারও নতুন আঙ্গিকে বড় পর্দায় ফিরছে। তরুণ নির্মাতারা সময়োপযোগী গতি ও আবহসংগীত যোগ করে গল্পগুলোতে নতুন মাত্রা আনছেন।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-tollywood-two-bengal-artist-collaboration",
    title: "দুই বাংলার শিল্পীদের যৌথ কাজ: সংগীত ও সিনেমায় বাড়ছে সাংস্কৃতিক সেতুবন্ধন",
    subtitle: "ঢাকা ও কলকাতার নির্মাতা, অভিনেতা ও সুরকারদের যৌথ প্রজেক্টগুলো প্রশংসা কুড়াচ্ছে দর্শক-সমালোচকদের।",
    category: "tollywood",
    categoryLabel: "টলিউড",
    image: "/images/demo/music-concert.jpg",
    author: "বিটাইমস টলিউড ডেস্ক",
    hoursAgo: 25,
    views: 2140,
    content: [
      "ভাষা ও সংস্কৃতির অভিন্ন শেকড় দুই বাংলার বিনোদন শিল্পকে আরও কাছাকাছি নিয়ে এসেছে। সাম্প্রতিক বেশ কয়েকটি ওয়েব ফিল্ম ও গানের অ্যালবামে যৌথ সৃজনশীলতা নজর কেড়েছে।",
    ],
  }),

  // 10. কে-ড্রামা ও এনিমে (k-world)
  makeDemoArticle({
    slug: "demo-kworld-kdrama-new-season-global-buzz",
    title: "কে-ড্রামার নতুন সিজন ঝড়: রোমান্টিক ফ্যান্টাসি ও থ্রিলারে মজেছেন তরুণ দর্শকরা",
    subtitle: "সিউলের শীর্ষ স্টুডিওগুলোর নতুন ১৬ পর্বের ড্রামা সিরিজগুলো মুক্তির প্রথম সপ্তাহেই গ্লোবাল টপ টেনে।",
    category: "k-world",
    categoryLabel: "কে-ড্রামা ও এনিমে",
    image: "/images/demo/hollywood-imax.jpg",
    author: "কে-ওয়ার্ল্ড ডেস্ক, বিটাইমস",
    hoursAgo: 7,
    views: 4240,
    isLive: true,
    content: [
      "বাংলাদেশের তরুণ স্ট্রিমিং দর্শকদের মধ্যে কোরিয়ান ড্রামার জনপ্রিয়তা দিন দিন নতুন উচ্চতায় যাচ্ছে। নিখুঁত প্রোডাকশন ভ্যালু, সংবেদনশীল গল্প ও মনে রাখার মতো সাউন্ডট্র্যাক কে-ড্রামাকে আলাদা পরিচয় দিয়েছে।",
      "নতুন মৌসুমে সময়-ভ্রমণ, কর্পোরেট রহস্য এবং উষ্ণ পারিবারিক গল্পের একাধিক সিরিজ ইতিমধ্যেই সামাজিক মাধ্যমে ব্যাপক আলোচনায়।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-kworld-anime-theatrical-record-worldwide",
    title: "বিশ্বজুড়ে এনিমে সিনেমার বক্স অফিস দাপট: বড় পর্দায় জাপানি অ্যানিমেশনের নতুন যুগ",
    subtitle: "আইম্যাক্স ও ৪ডিএক্স প্রযুক্তিতে এনিমে ফিচার ফিল্ম দেখতে প্রেক্ষাগৃহে উপচে পড়ছে দর্শক।",
    category: "k-world",
    categoryLabel: "কে-ড্রামা ও এনিমে",
    image: "/images/demo/ott-thriller.jpg",
    author: "এনিমে ও পপ কালচার ডেস্ক",
    hoursAgo: 18,
    views: 3120,
    content: [
      "একসময় কেবল টেলিভিশন ও ওটিটিতে সীমাবদ্ধ থাকা জাপানি এনিমে এখন বিশ্বব্যাপী মাল্টিপ্লেক্স বক্স অফিসের অন্যতম বড় আকর্ষণ।",
      "চমকপ্রদ হ্যান্ড-ড্রন অ্যানিমেশন, গভীর দার্শনিক গল্প ও অর্কেস্ট্রাল মিউজিক এনিমেকে সব বয়সী সিনেমাপ্রেমীর পছন্দে পরিণত করেছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-kworld-kpop-world-tour-production-craft",
    title: "কে-পপ ওয়ার্ল্ড ট্যুরের মঞ্চ প্রযুক্তি: লাইভ কনসার্টে নতুন মানদণ্ড",
    subtitle: "হলোগ্রাম ভিজ্যুয়াল, সিঙ্ক্রোনাইজড লাইট-স্টিক ও বিশাল স্টেজ ডিজাইনে বিশ্বসংগীতে নতুন অভিজ্ঞতা।",
    category: "k-world",
    categoryLabel: "কে-ড্রামা ও এনিমে",
    image: "/images/demo/music-concert.jpg",
    author: "কে-ওয়ার্ল্ড প্রতিবেদক",
    hoursAgo: 28,
    views: 2490,
    content: [
      "বিশ্বের বড় স্টেডিয়ামগুলোতে কে-পপ কনসার্ট এখন শুধু গানের আসর নয়, বরং পূর্ণাঙ্গ ভিজ্যুয়াল ও কোরিওগ্রাফি প্রদর্শনী।",
    ],
  }),

  // 11. রিভিউ (review)
  makeDemoArticle({
    slug: "demo-review-noir-thriller-critics-verdict",
    title: "রিভিউ: নিও-নয়্যার ওয়েব থ্রিলারটি কেন বছরের সেরা চিত্রনাট্যগুলোর একটি",
    subtitle: "বিটাইমস রেটিং ৪.৫/৫ — সংযত অভিনয়, বৃষ্টিভেজা সিনেমাটোগ্রাফি এবং শেষ দৃশ্যের অপ্রত্যাশিত মোড় দর্শককে মুগ্ধ করবে।",
    category: "review",
    categoryLabel: "রিভিউ",
    image: "/images/demo/ott-thriller.jpg",
    author: "সমালোচক ডেস্ক, বিটাইমস",
    hoursAgo: 8,
    views: 3340,
    aiSummary: "সংলাপের মিতব্যয়িতা, নিখুঁত সাউন্ড ডিজাইন ও চরিত্রগুলোর মনস্তাত্ত্বিক গভীরতার জন্য সিরিজটি ৪.৫/৫ রেটিং অর্জন করেছে।",
    content: [
      "সাম্প্রতিক বাংলা ওটিটি থ্রিলারগুলোর মধ্যে অকারণ উচ্চকিত আবহসংগীত এড়িয়ে যেভাবে এই সিরিজটি নীরবতাকে ব্যবহার করেছে, তা সত্যিই প্রশংসনীয়।",
      "প্রথম পর্ব থেকেই রহস্যের জাল ধীরে ধীরে বোনা হয়েছে, এবং প্রতিটি পার্শ্বচরিত্রের উপস্থিতি গল্পকে এগিয়ে নিতে অর্থবহ ভূমিকা রেখেছে।",
      "সমাপ্তি পর্বে কোনো তাড়াহুড়ো না করে যুক্তিসংগত ও আবেগঘন উপসংহার টানার কারণে সিরিজটি দীর্ঘদিন দর্শকের মনে গেঁথে থাকবে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-review-multiplex-musical-drama-verdict",
    title: "সিনেমা রিভিউ: বড় পর্দার মিউজিক্যাল ড্রামা—সুরের জাদু আর অভিনয়ের পরিমিতিবোধ",
    subtitle: "গল্পের প্রথমার্ধ কিছুটা ধীর হলেও দ্বিতীয়ার্ধের আবেগঘন দৃশ্য ও লাইভ অর্কেস্ট্রা সংগীত ছবিটিকে অনন্য করেছে।",
    category: "review",
    categoryLabel: "রিভিউ",
    image: "/images/demo/bollywood-gala.jpg",
    author: "চলচ্চিত্র সমালোচক, বিটাইমস",
    hoursAgo: 22,
    views: 2450,
    content: [
      "একটি মিউজিক্যাল ড্রামার প্রাণ হলো তার গান ও দৃশ্যায়ন। এ ছবিতে প্রতিটি গান গল্পের অবিচ্ছেদ্য অংশ হিসেবে ব্যবহৃত হয়েছে, যা দর্শকের মনোযোগ ধরে রাখে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-review-indie-short-film-anthology",
    title: "স্বল্পদৈর্ঘ্য চলচ্চিত্র রিভিউ: পনেরো মিনিটেই শহরের নিঃসঙ্গতার তীব্র কাব্য",
    subtitle: "ন্যূনতম সংলাপ ও শক্তিশালী ফ্রেমিংয়ে তরুণ নির্মাতার কাজটি উৎসব দর্শকদের প্রশংসা কুড়িয়েছে।",
    category: "review",
    categoryLabel: "রিভিউ",
    image: "/images/demo/drama-studio.jpg",
    author: "বিটাইমস রিভিউ ডেস্ক",
    hoursAgo: 34,
    views: 1790,
    content: [
      "বড় বাজেট ছাড়াও যে কেবল তীক্ষ্ণ পর্যবেক্ষণ ও সততার জোরে অসাধারণ সিনেমা বানানো যায়, এই স্বল্পদৈর্ঘ্য চলচ্চিত্রটি তার উজ্জ্বল প্রমাণ।",
    ],
  }),

  // 12. বক্স অফিস (box-office)
  makeDemoArticle({
    slug: "demo-boxoffice-weekend-collection-report",
    title: "সাপ্তাহিক বক্স অফিস রিপোর্ট: প্রথম তিন দিনেই মাল্টিপ্লেক্স আয়ে নতুন মাইলফলক",
    subtitle: "ঢাকা ও চট্টগ্রামের প্রাইম শোতে ৮৫ শতাংশের বেশি অকুপেন্সি নিয়ে শীর্ষে রয়েছে মৌসুমের সবচেয়ে আলোচিত ছবি।",
    category: "box-office",
    categoryLabel: "বক্স অফিস",
    image: "/images/demo/hollywood-imax.jpg",
    author: "বক্স অফিস ও ট্রেড ডেস্ক",
    hoursAgo: 4,
    views: 4510,
    content: [
      "চলতি সপ্তাহান্তে দেশের প্রেক্ষাগৃহগুলোতে দর্শক উপস্থিতি গত কয়েক মাসের সব রেকর্ড ছাড়িয়ে গেছে। শুক্রবার সকাল থেকেই শীর্ষ মাল্টিপ্লেক্সগুলোতে ছিল দীর্ঘ সারি।",
      "ট্রেড বিশ্লেষকদের তথ্যমতে, ইতিবাচক ওয়ার্ড-অব-মাউথের কারণে রোববারের সন্ধ্যার শোগুলোতেও অগ্রিম বুকিং প্রায় শতভাগ পূর্ণ ছিল।",
      "দ্বিতীয় সপ্তাহে আরও কয়েকটি সিঙ্গেল স্ক্রিন ও নতুন প্রেক্ষাগৃহ যুক্ত হলে মোট আয় বড় অঙ্কে পৌঁছাবে বলে আশা করা হচ্ছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-boxoffice-overseas-diaspora-market-growth",
    title: "বিদেশের বক্স অফিসে বাংলা সিনেমা: উত্তর আমেরিকা ও অস্ট্রেলিয়ায় বাড়তি শো",
    subtitle: "প্রবাসী দর্শকদের তুমুল চাহিদায় টরন্টো, নিউইয়র্ক, লন্ডন ও সিডনিতে দ্বিতীয় সপ্তাহে শো সংখ্যা দ্বিগুণ।",
    category: "box-office",
    categoryLabel: "বক্স অফিস",
    image: "/images/demo/dhallywood-premiere.jpg",
    author: "বক্স অফিস প্রতিবেদক",
    hoursAgo: 15,
    views: 2980,
    content: [
      "দেশীয় বাজারের পাশাপাশি আন্তর্জাতিক পরিবেশনা এখন বাংলা চলচ্চিত্রের আয়ের অন্যতম বড় উৎস হয়ে উঠেছে। একই দিনে বিশ্বব্যাপী মুক্তির কৌশল দারুণ সুফল দিচ্ছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-boxoffice-global-imax-ticket-trend",
    title: "বিশ্ব বক্স অফিস ট্রেন্ড: প্রিমিয়াম বড় ফরম্যাট স্ক্রিনে বাড়ছে দর্শকের ঝোঁক",
    subtitle: "সাধারণ হলের তুলনায় আইম্যাক্স ও ডলবি সিনেমা হলের টিকিট বিক্রির প্রবৃদ্ধি সর্বোচ্চ।",
    category: "box-office",
    categoryLabel: "বক্স অফিস",
    image: "/images/demo/bollywood-gala.jpg",
    author: "ট্রেড অ্যানালিসিস, বিটাইমস",
    hoursAgo: 29,
    views: 2120,
    content: [
      "ঘরে বসে স্ট্রিমিংয়ের সুবিধার মাঝেও বিশেষ ভিজ্যুয়াল ও সাউন্ড অভিজ্ঞতার জন্য দর্শকরা প্রিমিয়াম সিনেমা হলেই বেশি আসছেন।",
    ],
  }),

  // 13. মঞ্চ ও শিল্পকলা (stage-culture)
  makeDemoArticle({
    slug: "demo-stage-shilpakala-national-theatre-festival",
    title: "শিল্পকলায় জাতীয় নাট্যোৎসব: মঞ্চে আলো ছড়াচ্ছে নতুন প্রজন্মের পরীক্ষামূলক নাটক",
    subtitle: "সপ্তাহব্যাপী উৎসবে দেশের শীর্ষ নাট্যদলগুলোর মঞ্চায়ন, আলোক-প্রক্ষেপণ ও লাইভ আবহসংগীতে মুগ্ধ দর্শক।",
    category: "stage-culture",
    categoryLabel: "মঞ্চ ও শিল্পকলা",
    image: "/images/demo/bollywood-gala.jpg",
    author: "মঞ্চ ও শিল্পকলা ডেস্ক",
    hoursAgo: 10,
    views: 2640,
    content: [
      "সন্ধ্যার পর থেকেই নাট্যশালা প্রাঙ্গণে জমে উঠছে নাট্যকর্মী ও সংস্কৃতিপ্রেমীদের মিলনমেলা। ধ্রুপদী নাটকের পাশাপাশি সমকালীন পরীক্ষামূলক প্রযোজনাগুলো দর্শকদের বিশেষ প্রশংসা পাচ্ছে।",
      "তরুণ নির্দেশকদের মঞ্চসজ্জা, লাইভ কোরাস এবং অভিনয়ের শৃঙ্খলা বাংলাদেশের থিয়েটার চর্চায় নতুন প্রাণের সঞ্চার করেছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-stage-classical-dance-music-gala",
    title: "শীতের সন্ধ্যায় শাস্ত্রীয় নৃত্য ও যন্ত্রসংগীতের অনন্য আসর",
    subtitle: "সেতার, তবলা ও কত্থক নৃত্যের যুগলবন্দীতে মুখরিত ছিল রাজধানীর সাংস্কৃতিক মিলনায়তন।",
    category: "stage-culture",
    categoryLabel: "মঞ্চ ও শিল্পকলা",
    image: "/images/demo/music-concert.jpg",
    author: "সংস্কৃতি প্রতিবেদক",
    hoursAgo: 23,
    views: 1940,
    content: [
      "উচ্চাঙ্গসংগীত ও ধ্রুপদী নৃত্যের এই বিশেষ আসরে নবীন ও প্রবীণ শিল্পীদের পরিবেশনা শ্রোতা-দর্শকদের আচ্ছন্ন করে রাখে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-stage-film-society-retrospective-week",
    title: "চলচ্চিত্র সংসদের রেট্রোস্পেক্টিভ সপ্তাহ: ধ্রুপদী বাংলা সিনেমার ডিজিটাল প্রদর্শনী",
    subtitle: "কিংবদন্তি নির্মাতাদের কালজয়ী ছবিগুলো পুনঃসংরক্ষিত ৪কে সংস্করণে দেখার সুযোগ পাচ্ছেন তরুণ দর্শকরা।",
    category: "stage-culture",
    categoryLabel: "মঞ্চ ও শিল্পকলা",
    image: "/images/demo/drama-studio.jpg",
    author: "শিল্প ও সিনেমা ডেস্ক",
    hoursAgo: 36,
    views: 1620,
    content: [
      "ধ্রুপদী চলচ্চিত্রের ভাষা ও ইতিহাস নতুন প্রজন্মের কাছে পৌঁছে দিতে সপ্তাহব্যাপী এই প্রদর্শনী ও আলোচনা সভার আয়োজন করা হয়েছে।",
    ],
  }),

  // 14. ফ্যাশন ও গ্ল্যামার (fashion-glam)
  makeDemoArticle({
    slug: "demo-fashion-award-night-couture-highlights",
    title: "গালা নাইট ফ্যাশন স্পটলাইট: লাল গালিচায় সোনালি ও মিডনাইট ব্লু আভিজাত্য",
    subtitle: "কান থেকে ঢাকা—আন্তর্জাতিক পুরস্কার সন্ধ্যার লাল গালিচায় এবার রাজত্ব করছে মিনিমালিস্ট ভেলভেট ও হ্যান্ডলুম কুতুর।",
    category: "fashion-glam",
    categoryLabel: "ফ্যাশন ও গ্ল্যামার",
    image: "/images/demo/celebrity-portrait.jpg",
    author: "ফ্যাশন ও গ্ল্যামার ডেস্ক",
    hoursAgo: 7,
    views: 3610,
    photos: DEMO_PHOTOS_GALLERY,
    content: [
      "বিনোদন দুনিয়ার বড় উৎসব ও পুরস্কার সন্ধ্যা মানেই লাল গালিচার চোখধাঁধানো ফ্যাশন। এবারের মৌসুমে জাঁকজমকের চেয়ে নিখুঁত কাটিং, সমৃদ্ধ ফ্যাব্রিক এবং ক্লাসিক রঙের ব্যবহার বেশি নজর কেড়েছে।",
      "দেশীয় ডিজাইনারদের তৈরি আধুনিক সিলুয়েটের গাউন ও শেরওয়ানিগুলো আন্তর্জাতিক ফ্যাশন ম্যাগাজিনের পাতাতেও প্রশংসিত হচ্ছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-fashion-winter-showbiz-style-trends",
    title: "শীতের প্রিমিয়ার ফ্যাশন: তারকাদের লুকে ক্লাসিক টেইলারিং ও ভিন্টেজ জুয়েলারি",
    subtitle: "সন্ধ্যার চলচ্চিত্র প্রিমিয়ার ও প্রেস কনফারেন্সে এবার জনপ্রিয় হয়ে উঠেছে ওভারসাইজড ব্লেজার ও পার্ল অ্যাক্সেসরিজ।",
    category: "fashion-glam",
    categoryLabel: "ফ্যাশন ও গ্ল্যামার",
    image: "/images/demo/photostory-redcarpet.jpg",
    author: "স্টাইল ও লুকবুক ডেস্ক",
    hoursAgo: 19,
    views: 2590,
    content: [
      "চলচ্চিত্র প্রচারণা ও প্রিমিয়ার শোতে তারকাদের স্টাইলিং এখন তরুণদের ফ্যাশন ট্রেন্ড নির্ধারণে বড় ভূমিকা রাখছে।",
    ],
  }),
  makeDemoArticle({
    slug: "demo-fashion-costume-designers-behind-cinema",
    title: "পর্দার পেছনের কস্টিউম ডিজাইনার: কীভাবে পোশাকেই জীবন্ত হয়ে ওঠে সিনেমার চরিত্র",
    subtitle: "পিরিয়ড ড্রামা থেকে আধুনিক থ্রিলার—চরিত্রের মনস্তত্ত্ব ফুটিয়ে তুলতে পোশাক পরিকল্পনার সূক্ষ্ম গল্প।",
    category: "fashion-glam",
    categoryLabel: "ফ্যাশন ও গ্ল্যামার",
    image: "/images/demo/dhallywood-premiere.jpg",
    author: "বিটাইমস গ্ল্যামার ডেস্ক",
    hoursAgo: 31,
    views: 2040,
    content: [
      "একটি চরিত্র সংলাপ বলার আগেই দর্শক তার পোশাকের রঙ ও ধরন দেখে ব্যক্তিত্ব অনুভব করেন—এটাই আধুনিক কস্টিউম ডিজাইনের প্রকৃত শিল্প।",
    ],
  }),
];

/**
 * Merges real backend entertainment categories with demo entertainment categories.
 * Once the backend provides >= 4 entertainment categories, ALL demo categories
 * automatically disappear.
 */
export function mergeCategoriesWithDemo(realCategories = []) {
  if (realCategories.length >= DEMO_CATEGORY_AUTODELETE_THRESHOLD) {
    return realCategories;
  }
  const seen = new Set(realCategories.map((c) => String(c.slug || "").toLowerCase()));
  const merged = [...realCategories];
  for (const demoCat of DEMO_CATEGORIES) {
    if (!seen.has(demoCat.slug)) {
      seen.add(demoCat.slug);
      merged.push(demoCat);
    }
  }
  return merged;
}

/**
 * Merges real backend entertainment articles with demo entertainment articles.
 * - Real backend articles ALWAYS appear first.
 * - Per-category auto-delete: Once any category has >= 3 real published articles,
 *   all demo articles in that category automatically disappear.
 * - Global auto-delete: Once total real entertainment articles >= 12,
 *   100% of demo articles across the entire site automatically disappear.
 */
export function mergeArticlesWithDemo(realArticles = [], mergedCategories = []) {
  if (realArticles.length >= DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD) {
    return realArticles;
  }

  const realIds = new Set(realArticles.map((a) => a.id));
  const realCountBySlug = new Map();
  for (const a of realArticles) {
    const slug = String(a.category || "").toLowerCase();
    realCountBySlug.set(slug, (realCountBySlug.get(slug) || 0) + 1);
  }

  const allowedSlugs = new Set(
    mergedCategories.map((c) => String(c.slug || "").toLowerCase())
  );

  const demoFill = DEMO_ARTICLES.filter((demo) => {
    if (realIds.has(demo.id)) return false;
    if (allowedSlugs.size > 0 && !allowedSlugs.has(demo.category)) return false;
    const count = realCountBySlug.get(demo.category) || 0;
    return count < DEMO_ARTICLE_PER_CATEGORY_AUTODELETE_THRESHOLD;
  });

  return [...realArticles, ...demoFill];
}

export function findDemoArticleBySlug(slug) {
  const target = String(slug || "").trim();
  if (!target) return null;
  return DEMO_ARTICLES.find((a) => a.slug === target || a.id === target) || null;
}

export function mergeCategoryArticlesWithDemo(
  slug,
  realCategoryArticles = [],
  globalRealArticleCount = 0
) {
  if (
    globalRealArticleCount >= DEMO_ARTICLE_GLOBAL_AUTODELETE_THRESHOLD ||
    realCategoryArticles.length >= DEMO_ARTICLE_PER_CATEGORY_AUTODELETE_THRESHOLD
  ) {
    return realCategoryArticles;
  }
  const realIds = new Set(realCategoryArticles.map((a) => a.id));
  const normalizedSlug = String(slug || "").toLowerCase();
  const demoFill = DEMO_ARTICLES.filter(
    (a) => a.category === normalizedSlug && !realIds.has(a.id)
  );
  return [...realCategoryArticles, ...demoFill];
}
