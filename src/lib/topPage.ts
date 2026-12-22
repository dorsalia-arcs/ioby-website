// Builds the top page and its menu pages (/, /news/, /business/, /products/, /company/, /contact/)
// from the designer's single-file site in src/ioby-top/index.html.
// That file holds one <section id="panel-…"> per menu item. Each page here keeps the header, the
// footer and only its own panel, so every menu item has its own URL, title and content for search
// engines, while the markup and CSS stay the designer's.
import top from '../ioby-top/index.html?raw';
import { company, contact, paths, siteName } from '../data/site';
import { news, newsDate, newsPath } from '../data/news';

export const sections = ['top', 'news', 'business', 'products', 'company', 'contact'] as const;
export type Section = (typeof sections)[number];

const meta: Record<Section, { path: string; title: string; description: string }> = {
  top: {
    path: paths.home,
    title: `${siteName} | 資料作成・データ整理・業務効率化のサポート`,
    description: 'iObY（アイオビー）は、資料作成・データ整理・業務効率化をサポートします。小さな面倒を、大きな効率に。',
  },
  news: {
    path: paths.news,
    title: `お知らせ | ${siteName}`,
    description: 'iObY（アイオビー）からのお知らせです。サービスのこと、私たちの取り組みのこと。',
  },
  business: {
    path: paths.business,
    title: `事業内容 | ${siteName}`,
    description: '資料作成サポート、データ整理・可視化、業務の仕組み化・効率化（AI活用サポート・ツール開発）。iObYの3つのサポートをご紹介します。',
  },
  products: {
    path: paths.products,
    title: `アプリ一覧 | ${siteName}`,
    description: 'iObYが開発するアプリの一覧です。デスクトップに置く時計アプリ「iObY Clock」などをご紹介します。',
  },
  company: {
    path: paths.company,
    title: `会社概要 | ${siteName}`,
    description: 'iObYは合同会社Dorsalia Arcsの一部門です。私たちの考え方と会社概要をご紹介します。',
  },
  contact: {
    path: paths.contact,
    title: `お問い合わせ | ${siteName}`,
    description: '資料作成・データ整理・業務効率化のご相談はこちらから。まとまっていない段階でも、お気軽にお聞かせください。',
  },
};

// Values go into text and attributes, so escape them; a function replacer keeps "$&" etc. literal.
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const latest = news[0];
const renewal = news.find((item) => item.slug === 'site-renewal')!;
const clockRelease = news.find((item) => item.slug === 'iobyclock-release')!;
const markers: [string, string][] = [
  ['%%PAGE_TOP%%', paths.home],
  ['%%PAGE_NEWS%%', paths.news],
  ['%%PAGE_BUSINESS%%', paths.business],
  ['%%PAGE_PRODUCTS%%', paths.products],
  ['%%PAGE_COMPANY%%', paths.company],
  ['%%PAGE_CONTACT%%', paths.contact],
  ['%%IOBYCLOCK%%', paths.iobyclock],
  ['%%NEWS_RENEWAL%%', newsPath(renewal)],
  ['%%NEWS_IOBYCLOCK%%', newsPath(clockRelease)],
  ['%%NEWS_LATEST_URL%%', newsPath(latest)],
  ['%%NEWS_LATEST_ISO%%', latest.date],
  ['%%NEWS_LATEST_DATE%%', newsDate(latest)],
  ['%%NEWS_LATEST_TITLE%%', latest.title],
  ['%%SITE_PRIVACY%%', paths.privacy],
  ['%%PRIVACY%%', paths.iobyclockPrivacy],
  ['%%TOKUSHOHO%%', paths.tokushoho],
  ['%%SUPPORT_EMAIL%%', contact.supportEmail],
  ['%%COMPANY_URL%%', company.url],
  ['%%COMPANY_EN%%', company.nameEn],
  ['%%COMPANY%%', company.nameJa],
  ['%%ADDRESS%%', company.address],
  ['%%REPRESENTATIVE%%', company.representative],
];
const links = /^%%(PAGE_|IOBYCLOCK|NEWS_RENEWAL|NEWS_IOBYCLOCK|NEWS_LATEST_URL|SITE_PRIVACY|PRIVACY|TOKUSHOHO|COMPANY_URL)/;
for (const [marker, value] of markers) {
  if (links.test(marker) && !/^(https:\/\/|\/)/.test(value)) throw new Error(`Link must start with https:// or /: ${value}`);
}

const site = 'https://ioby.net';

// Only on /: structured data for the site name and the organization, and a forward for the old
// single-page addresses (/#contact, /?page=contact) that other sites and old links may still use.
const topHead = (): string => {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'iObY', alternateName: ['アイオビー', siteName], url: `${site}/` },
      {
        '@type': 'Organization',
        name: 'iObY',
        alternateName: 'アイオビー',
        url: `${site}/`,
        logo: `${site}/icon-512.png`,
        email: contact.supportEmail,
        parentOrganization: { '@type': 'Organization', name: company.nameJa, alternateName: company.nameEn, url: company.url },
      },
    ],
  };
  const old = sections.filter((s) => s !== 'top').map((s) => [s, meta[s].path]);
  return (
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` +
    `<script>(function(){var m=${JSON.stringify(Object.fromEntries(old))};function f(){var k=location.hash.slice(1)||new URLSearchParams(location.search).get('page');if(k&&m[k])location.replace(m[k]);}f();addEventListener('hashchange',f);})();</script>`
  );
};

export function renderTop(section: Section): string {
  let html = markers.reduce((out, [marker, value]) => out.replaceAll(marker, () => esc(value)), top);

  // The designer's file refers to assets relatively (so it opens from a folder); pages live at several depths here.
  html = html.replace(/(href|src)="assets\//g, '$1="/assets/');

  // Keep only this section's panel: panels are siblings inside <main>, each running to the next one.
  const starts = [...html.matchAll(/<section id="panel-(\w+)">/g)].map((m) => ({ name: m[1], at: m.index! }));
  const end = html.indexOf('</main>');
  if (starts.map((s) => s.name).join() !== sections.join() || end < 0) {
    throw new Error(`Unexpected panels in src/ioby-top/index.html: ${starts.map((s) => s.name).join()}`);
  }
  const i = starts.findIndex((s) => s.name === section);
  const from = starts[i].at;
  const to = i + 1 < starts.length ? starts[i + 1].at : end;
  html = html.slice(0, starts[0].at) + html.slice(from, to) + html.slice(end);

  // Mark the current menu item (styled like the designer's selected tab, see ioby.css).
  html = html.replace(`<a id="tab-${section}" `, `<a id="tab-${section}" aria-current="page" `);

  const m = meta[section];
  html = html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(m.description)}">`)
    .replace(
      '</head>',
      () =>
        `<link rel="canonical" href="${site}${m.path}">` +
        `<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/ioby-logo.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">` +
        (section === 'top' ? topHead() : '') +
        '</head>',
    );

  const left = html.match(/%%[A-Z_]+%%/);
  if (left) throw new Error(`Unresolved marker in the top page: ${left[0]}`);
  if (!html.includes(`<title>${esc(m.title)}</title>`) || !html.includes('rel="canonical"')) {
    throw new Error('Top page head did not take the title or canonical link');
  }
  return html;
}
