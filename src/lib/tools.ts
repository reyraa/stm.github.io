const base = import.meta.env.BASE_URL;

/**
 * Prefix an absolute, in-site path with the configured `base` so links and
 * assets resolve correctly when the site is served from a subpath
 * (e.g. GitHub Pages project sites at /stm-group/).
 */
export function withBase(path = '/'): string {
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}` || '/';
}


export function isHome(path = '/'): boolean {
  const regex = new RegExp(/^\/|\/$/gi);
  const normalizedBase = base.replace(regex, '');
  const normalizedPath = path.replace(regex, '');
  return normalizedBase == normalizedPath;
}
