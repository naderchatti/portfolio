import type { Metadata } from 'next';
import { BuildTiles } from '@/components/lab/build-tiles';
import { NodePanel } from '@/components/lab/node-panel';
import { ScreensGrid } from '@/components/lab/screens-grid';
import { ServicesList } from '@/components/lab/services-list';
import { FramedImage } from '@/components/ui/framed-image';
import { PageHeader } from '@/components/ui/page-header';
import { PageSection } from '@/components/ui/page-section';
import { labIntro } from '@/content/lab';
import { t } from '@/content/types';
import { uiLab } from '@/content/ui-lab';
import { localeHref, pageAlternates, type Locale } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { site } from '@/lib/site';

export function labMetadata(lang: Locale): Metadata {
  const title = t(labIntro.title, lang);
  const description = t(uiLab.metaDescription, lang);
  const image = { url: `/og/${lang}/lab.png`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: pageAlternates(lang, '/lab/'),
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      title: `${title} — ${site.name}`,
      description,
      url: localeHref(lang, '/lab/'),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: `${title} — ${site.name}`, description, images: [image.url] },
  };
}

export async function LabPage({ lang }: { lang: Locale }) {
  const posts = new Set((await getAllPosts(lang)).map((post) => post.slug));

  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
      <PageHeader path="lab" title={t(labIntro.title, lang)} lead={t(labIntro.lead, lang)} className="pt-16 pb-7" />

      <div className="mb-10">
        <FramedImage
          name={labIntro.hero.image}
          lang={lang}
          ratio="16/9"
          priority
          zoom={{ group: 'lab-hero' }}
          sizes="(min-width: 1120px) 1056px, 100vw"
        />
      </div>

      <PageSection id="infrastructure" title={t(uiLab.infrastructure, lang)}>
        <NodePanel lang={lang} />
      </PageSection>

      <PageSection id="builds" title={t(uiLab.builds, lang)}>
        <BuildTiles lang={lang} posts={posts} />
      </PageSection>

      <PageSection id="services" title={t(uiLab.services, lang)}>
        <ServicesList lang={lang} />
      </PageSection>

      <PageSection id="screens" title={t(uiLab.screens, lang)} className="pb-16">
        <ScreensGrid lang={lang} />
      </PageSection>
    </div>
  );
}
