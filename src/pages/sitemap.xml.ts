import { apps } from '../data/apps';
import { documents } from '../data/studio';

export function GET({ site }: { site: URL }) {
  const paths = ['/', '/about/', '/support/', ...apps.map((a) => `/${a.slug}/`), ...documents.map((d) => `/${d.app}/${d.page}/`)];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
