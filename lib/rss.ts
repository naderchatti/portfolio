import { getLogStrings } from '@/content/ui-log';
import { getMessages, localeHref, type Locale } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { site } from '@/lib/site';

function escape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** RSS 2.0 feed of the published posts in one language (`/log/rss.xml`, `/fr/log/rss.xml`). */
export async function rssFeed(lang: Locale): Promise<Response> {
  const messages = getMessages(lang);
  const ui = getLogStrings(lang);
  const posts = await getAllPosts(lang, { includeDrafts: false });
  const home = `${site.url}${localeHref(lang, '/log/')}`;
  const self = `${site.url}${localeHref(lang, '/log/rss.xml')}`;

  const items = posts
    .map((post) => {
      const url = `${site.url}${localeHref(lang, `/log/${post.slug}/`)}`;
      return [
        '    <item>',
        `      <title>${escape(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${escape(post.summary)}</description>`,
        `      <category>${escape(ui.categories[post.category])}</category>`,
        post.date ? `      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>` : null,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(ui.feedTitle)}</title>
    <link>${home}</link>
    <description>${escape(messages.log.lead)}</description>
    <language>${lang === 'fr' ? 'fr-FR' : 'en-US'}</language>
    <atom:link href="${self}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
