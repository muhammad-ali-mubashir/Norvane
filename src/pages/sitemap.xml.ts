import type { APIRoute } from 'astro';
import { services } from '../data/services';

const paths = [
  '/',
  '/services/',
  ...services.map((s) => `/services/${s.slug}/`),
  '/approach/',
  '/industries/',
  '/about/',
  '/careers/',
  '/contact/',
  '/privacy/',
  '/terms/',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://norvane.au');
  const urls = paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
