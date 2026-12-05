const specialPages = {
  latest: "/archive",
  photostory: "/photostory",
  tube: "/tube",
  newstoday: "/newstoday",
  archive: "/archive-calendar",
};

export const categoryOrder = [
  "culture",
  "entertainment",
  "binodon",
  "dhallywood",
  "drama",
  "natok",
  "ott",
  "cinema",
  "film",
  "tollywood",
  "bollywood",
  "hollywood",
  "music",
  "celebrity",
  "star",
  "showbiz",
  "glitz",
  "tv",
  "theater",
  "art-culture",
  "fashion",
  "awards",
  "review",
  "photostory",
  "tube",
  "newstoday",
  "archive",
];

export function categoryHref(slug) {
  return specialPages[slug] || `/category/${encodeURIComponent(slug)}`;
}

export function navigationItems(categories) {
  return categories.map((category) => ({
    label: category.name,
    href: categoryHref(category.slug),
  }));
}

export function isHomeCategory(slug) {
  return !Object.keys(specialPages).includes(slug);
}
