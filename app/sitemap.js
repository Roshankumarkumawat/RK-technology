import { collections } from '../lib/content';
import { getSiteOrigin } from '../lib/site-url';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  const base = getSiteOrigin();
  if (!base) return [];

  const paths = ['/', '/about', '/contact'];
  for (const [section, collection] of Object.entries(collections)) {
    paths.push('/' + section);
    for (const { slug } of collection.items) paths.push('/' + section + '/' + slug);
  }
  return paths.map((path) => ({ url: new URL(path, base).href }));
}
