import en from '@/messages/en.json';
import fr from '@/messages/fr.json';

export const locales = ['en', 'fr'] as const;
export const defaultLocale = 'en' satisfies Locale;

export type Locale = (typeof locales)[number];
export type Messages = typeof en;

const messages: Record<Locale, Messages> = { en, fr };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'fr' : 'en';
}

/**
 * Site path in a locale: English lives at the root, French under `/fr`.
 * `path` is locale-free and starts with `/` (`/lab/`, `/log/rss.xml`, `/#built`).
 */
export function localeHref(locale: Locale, path = '/'): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Locale of a pathname: `/fr` or `/fr/…` is French, everything else English. */
function localeOfPath(pathname: string): Locale {
  return pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : defaultLocale;
}

/** Locale-free part of a pathname: `/fr/lab/` → `/lab/`, `/fr` → `/`, `/lab/` → `/lab/`. */
export function basePath(pathname: string): string {
  if (localeOfPath(pathname) === defaultLocale) return pathname || '/';
  return pathname.slice('/fr'.length) || '/';
}

/** The same page in another locale: `/lab/` ↔ `/fr/lab/`. */
export function localizePath(pathname: string, locale: Locale): string {
  return localeHref(locale, basePath(pathname));
}

/** `alternates` for page metadata: canonical in `lang`, hreflang en/fr, x-default → English. */
export function pageAlternates(lang: Locale, path: string, available: readonly Locale[] = locales) {
  return {
    canonical: localeHref(lang, path),
    languages: {
      ...Object.fromEntries(available.map((locale) => [locale, localeHref(locale, path)])),
      ...(available.includes(defaultLocale) ? { 'x-default': localeHref(defaultLocale, path) } : {}),
    },
  };
}
