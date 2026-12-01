import "server-only";

/**
 * The public address of the site, used for canonical links, the sitemap and
 * social previews.
 *
 * Set NEXT_PUBLIC_SITE_URL once a custom domain is connected
 * (e.g. https://nexoraskilltech.com). On Railway it otherwise falls back to the
 * service's generated domain.
 */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const railway = process.env.RAILWAY_PUBLIC_DOMAIN;
  if (railway) return `https://${railway}`;
  return "http://localhost:3000";
}
