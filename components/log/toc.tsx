import type { TocEntry } from '@/lib/posts';

/** “On this page”: the `##` headings. Side column on desktop, stacked above the article on mobile. */
export function TableOfContents({ entries, label }: { entries: TocEntry[]; label: string }) {
  if (entries.length === 0) return null;
  return (
    <nav
      aria-label={label}
      className="rounded-card border bg-card p-4 lg:sticky lg:top-[72px] lg:max-h-[calc(100dvh-96px)] lg:overflow-y-auto"
    >
      <p className="mb-2.5 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">{label}</p>
      <ol className="flex flex-col gap-0.5">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className="flex min-h-11 items-center rounded-md px-1.5 py-1 text-[13px] leading-snug text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:min-h-0"
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
