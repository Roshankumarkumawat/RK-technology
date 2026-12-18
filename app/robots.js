import { getSiteOrigin } from '../lib/site-url';

export const dynamic = 'force-dynamic';

export default function robots() {
  const origin = getSiteOrigin();
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: origin && new URL('/sitemap.xml', origin).href
  };
}
