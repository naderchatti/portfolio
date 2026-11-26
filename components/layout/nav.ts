import { localeHref, type Locale } from '@/lib/i18n';
import type { NavKey } from '@/lib/site';

export type { NavKey };

/** Primary pages, in nav order. Home is the name/logo link. */
export const navItems: readonly NavKey[] = ['lab', 'log', 'uses'];

/** `/lab/` or `/fr/lab/` (trailing slash matches the static export). */
export function navHref(locale: Locale, key: NavKey): string {
  return localeHref(locale, `/${key}/`);
}
