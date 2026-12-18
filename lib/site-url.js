export function getSiteOrigin() {
  const value = process.env.RK_SITE_URL?.trim();
  if (!value) return undefined;

  const site = URL.parse(value);
  if (!site || !['https:', 'http:'].includes(site.protocol) || site.username || site.password ||
      site.pathname !== '/' || site.search || site.hash) {
    throw new Error('Set RK_SITE_URL to the public website origin, such as https://your-domain.example.');
  }

  return site.origin;
}

export function canonicalMetadata(path) {
  const origin = getSiteOrigin();
  return origin ? { alternates: { canonical: new URL(path, origin).href } } : {};
}
