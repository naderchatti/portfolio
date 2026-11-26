import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { fontVariables } from '@/app/fonts';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Lightbox } from '@/components/media/lightbox';
import { t } from '@/content/types';
import { uiMedia } from '@/content/ui-media';
import { getMessages, localeHref, pageAlternates, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

export const localeViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

/** Site-wide metadata for one locale's root layout (`app/(en)/layout.tsx`, `app/(fr)/fr/layout.tsx`). */
export function localeRootMetadata(lang: Locale): Metadata {
  const messages = getMessages(lang);
  const image = { url: `/og/${lang}/home.png`, width: 1200, height: 630, alt: messages.meta.title };

  return {
    metadataBase: new URL(site.url),
    title: { default: messages.meta.title, template: `%s — ${site.name}` },
    description: messages.meta.description,
    alternates: pageAlternates(lang, '/'),
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      title: messages.meta.title,
      description: messages.meta.description,
      url: localeHref(lang, '/'),
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: messages.meta.title,
      description: messages.meta.description,
      images: [image.url],
    },
  };
}

/** The `<html>` shell shared by both locales; each locale has its own root layout so `lang` is static. */
export function LocaleRoot({ lang, children }: { lang: Locale; children: ReactNode }) {
  const messages = getMessages(lang);

  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div id="top" className="flex min-h-dvh flex-col">
            <a
              href="#main"
              className="sr-only z-50 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
              {messages.a11y.skipToContent}
            </a>
            <SiteHeader locale={lang} messages={messages} />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>
            <SiteFooter locale={lang} messages={messages} />
          </div>
          <Lightbox
            strings={{
              dialog: t(uiMedia.dialog, lang),
              close: t(uiMedia.close, lang),
              previous: t(uiMedia.previous, lang),
              next: t(uiMedia.next, lang),
              position: t(uiMedia.position, lang),
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
