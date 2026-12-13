// /sitemap.xml for search engines (listed in public/robots.txt). Add new pages here.
// Redirect pages (astro.config.mjs) and 404 are left out on purpose.
import { paths } from '../data/site';
import { news, newsPath } from '../data/news';

const site = 'https://ioby.net';
const pages = [
  paths.home,
  paths.news,
  paths.business,
  paths.products,
  paths.company,
  paths.contact,
  paths.iobyclock,
  ...news.map(newsPath),
  paths.privacy,
  paths.tokushoho,
  paths.iobyclockPrivacy,
  '/iobylauncher/',
  '/iobylauncher/privacy/',
];

export function GET() {
  const urls = pages.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
