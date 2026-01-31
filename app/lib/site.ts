export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? '';

export function buildSiteUrl(path: string) {
  if (!siteUrl) {
    return path;
  }

  if (path.startsWith('http')) {
    return path;
  }

  return `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`;
}
