const base = import.meta.env.BASE_URL;

/**
 * Prefix an absolute, in-site path with the configured `base` so links and
 * assets resolve correctly when the site is served from a subpath
 * (e.g. GitHub Pages project sites at /stm.github.io/).
 */
export function withBase(path = '/'): string {
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}` || '/';
}
