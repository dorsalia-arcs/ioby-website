import { iobyclock, paths } from './site';

// NEWS articles. Each one gets a page at /news/<slug>/ (src/pages/news/[slug].astro) and goes into /sitemap.xml.
// The NEWS panel (src/ioby-top/index.html) shows news[0] as the large card from these values; the rows
// under it (older articles) are written by hand: when adding an article, move the previous large one there.
export interface NewsItem {
  slug: string;
  date: string; // YYYY-MM-DD
  tag: string;
  title: string;
  body: string[]; // paragraphs
  links?: { label: string; href: string }[]; // shown under the body
}

// Newest first: the top page's NEWS strip shows news[0].
export const news: NewsItem[] = [
  {
    slug: 'iobylauncher-release',
    date: '2026-12-23',
    tag: 'お知らせ',
    title: 'iObY Launcher の Windows 版を公開しました',
    body: [
      'ランチャーアプリ「iObY Launcher」の Windows 版を公開しました。',
      'Microsoft Store で 2026年12月22日から配信しています。',
      '検索窓を呼び出し、数文字打って Enter。いつものアプリやフォルダを、すばやく開けます。無料版のほか、アプリ内で購入できるフル版（330円・買い切り）もあります。フル版では、検索窓の背景に好きな画像を設定できます。',
    ],
    links: [
      { label: 'iObY Launcher のページ', href: '/iobylauncher/' },
      { label: 'Microsoft Store', href: 'https://apps.microsoft.com/detail/9NFH398DM35R' },
    ],
  },
  {
    slug: 'iobyclock-release',
    date: '2026-11-28',
    tag: 'お知らせ',
    title: 'iObY Clock の Windows 版・iPhone・iPad 版・Android 版を公開しました',
    body: [
      '時計アプリ「iObY Clock」の Windows 版、iPhone・iPad 版、Android 版を公開しました。',
      'Windows 版は Microsoft Store で 2026年11月2日から、iPhone・iPad 版は App Store で 2026年11月26日から、Android 版は Google Play で 2026年11月28日から配信しています。',
      'テーマや書体、画像・動画の背景を組み合わせて、自分好みの時計にできます。無償版のほか、アプリ内で購入できる有償版（330円）もあります。',
    ],
    links: [
      { label: 'iObY Clock のページ', href: paths.iobyclock },
      ...(iobyclock.storeUrl ? [{ label: 'Microsoft Store', href: iobyclock.storeUrl }] : []),
      ...(iobyclock.iosUrl ? [{ label: 'App Store', href: iobyclock.iosUrl }] : []),
      ...(iobyclock.androidUrl ? [{ label: 'Google Play', href: iobyclock.androidUrl }] : []),
    ],
  },
  {
    slug: 'site-renewal',
    date: '2026-11-04',
    tag: 'お知らせ',
    title: 'Webサイトをリニューアルしました',
    body: [
      'iObYのWebサイトをリニューアルしました。',
      '資料作成・データ整理・業務効率化のサポートと、Windows向けアプリ「iObY Clock」をご紹介しています。',
      'お困りごとがあれば、お気軽にご相談ください。',
    ],
  },
];

export const newsPath = (item: NewsItem) => `/news/${item.slug}/`;
export const newsDate = (item: NewsItem) => item.date.replaceAll('-', '.');
