import { base, defaultLocale, moreLocales } from '@/config'

/**
 * Strip base path prefix from a URL path
 *
 * @param path The path to strip base from
 * @returns Path without base prefix
 */
export function stripBasePath(path: string): string {
  return base && path.startsWith(base)
    ? path.slice(base.length)
    : path
}

/**
 * Create locale paths for getStaticPaths in Astro pages
 * Generates paths for default locale and all additional locales
 *
 * @param getParams Function that generates params object for a given language
 * @returns Array of path objects with params and props
 */
export function createLocalePaths<T extends Record<string, string | undefined>>(
  getParams: (lang: string) => T,
): Array<{ params: T, props: { lang: string } }> {
  const paths: Array<{ params: T, props: { lang: string } }> = []

  // Default locale
  paths.push({
    params: getParams(defaultLocale),
    props: { lang: defaultLocale },
  })

  // More locales
  moreLocales.forEach((lang: string) => {
    paths.push({
      params: getParams(lang),
      props: { lang },
    })
  })

  return paths
}
