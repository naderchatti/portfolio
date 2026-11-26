import Link from 'next/link';
import { Picture } from '@/components/media/picture';
import { Section } from '@/components/home/primitives';
import { getImage } from '@/content/media';
import { labIntro, tiles, type LabTile } from '@/content/lab';
import { t } from '@/content/types';
import { localeHref, type Locale, type Messages } from '@/lib/i18n';

type LabProps = { lang: Locale; messages: Messages };

type FeaturedTile = LabTile & Required<Pick<LabTile, 'featured' | 'media' | 'post'>>;

function isFeatured(tile: LabTile): tile is FeaturedTile {
  return Boolean(tile.featured && tile.media && tile.post);
}

/** Home-page teaser: the featured builds as compact cards, then a link to /lab. */
export function Lab({ lang, messages }: LabProps) {
  const featured = tiles.filter(isFeatured);

  return (
    <Section id="lab" title={t(labIntro.title, lang)} lead={t(labIntro.homeLead, lang)}>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {featured.map((tile) => {
          const image = getImage(tile.media.main);
          return (
            <li key={tile.slug} className="flex">
              <Link
                href={localeHref(lang, `/log/${tile.post}/`)}
                className="group flex w-full items-center gap-3 rounded-card border bg-card p-2.5 transition-colors hover:border-muted-foreground sm:flex-col sm:items-stretch sm:gap-2"
              >
                <Picture
                  image={image}
                  lang={lang}
                  alt=""
                  fit={image.focal ? 'cover' : 'contain'}
                  sizes="(min-width: 1120px) 340px, (min-width: 640px) 30vw, 96px"
                  className="aspect-[4/3] w-24 shrink-0 rounded-lg border bg-secondary sm:aspect-[16/10] sm:w-full dark:bg-surface"
                />
                <span className="flex min-w-0 flex-col gap-0.5 sm:px-1 sm:pb-1">
                  <span className="text-[15px] font-semibold group-hover:underline group-hover:underline-offset-[3px]">
                    {t(tile.title, lang)}
                  </span>
                  <span className="text-[13px] text-muted-foreground">{t(tile.featured.summary, lang)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href={localeHref(lang, '/lab/')}
        className="mt-5 inline-flex min-h-11 items-center rounded-md text-[13px] font-medium hover:underline hover:underline-offset-[3px] max-sm:w-full max-sm:justify-center sm:min-h-0"
      >
        {messages.sections.lab.explore}
      </Link>
    </Section>
  );
}
