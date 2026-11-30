// Facts shown on the site. Company facts must match dorsalia-website/src/data/site.ts (登記).
export const company = {
  nameJa: '合同会社Dorsalia Arcs',
  nameEn: 'Dorsalia Arcs LLC',
  representative: '代表社員 岩渕 貴洋',
  address: '〒103-0022 東京都中央区日本橋室町1丁目11番12号 日本橋水野ビル7階',
  url: 'https://dorsaliaarcs.com',
};

export const contact = {
  supportEmail: 'support@ioby.net',
  phone: '050-5586-3492',
};

// Site name used in page titles (owner's decision, 2026-11-28: the reading helps katakana searches).
export const siteName = 'iObY│アイオビー';

export const paths = {
  home: '/',
  // The top page's menu: each one is its own page (src/pages/[section].astro).
  news: '/news/',
  business: '/business/',
  products: '/products/',
  company: '/company/',
  contact: '/contact/',
  iobyclock: '/iobyclock/',
  privacy: '/privacy/',
  iobyclockPrivacy: '/iobyclock/privacy/',
  tokushoho: '/tokushoho/',
  iobyclockFontLicense: '/iobyclock/fonts/LICENSE.txt',
};

// Microsoft Store listing (released 2026-11). The iObY Clock LP buttons read it:
// null shows "近日公開", a URL turns them into links.
// iosUrl / androidUrl: App Store / Google Play listings, read the same way by the same LP (its iPhone・Android buttons).
export const iobyclock = {
  storeUrl: 'https://apps.microsoft.com/detail/9P72DPB3Q5HK' as string | null,
  iosUrl: 'https://apps.apple.com/app/id6822755635' as string | null,
  androidUrl: 'https://play.google.com/store/apps/details?id=net.ioby.clock' as string | null,
};
