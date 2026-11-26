'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchDialog } from '@/components/search/search-dialog';
import { getSearchStrings } from '@/content/ui-search';
import type { Locale, Messages } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type CommandMenuProps = {
  locale: Locale;
  messages: Pick<Messages, 'command' | 'nav' | 'theme' | 'locale'>;
  className?: string;
};

const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** `⌘K` on Apple platforms, `Ctrl K` elsewhere (`⌘K` during prerender, corrected after hydration). */
function useShortcutLabel(): string {
  const apple = useSyncExternalStore(subscribe, isApple, () => true);
  return apple ? '⌘K' : 'Ctrl K';
}

/**
 * Site search and quick actions (⌘K / Ctrl+K): a search icon button, with the shortcut beside the icon
 * from `sm` up. The index loads on first open.
 */
export function CommandMenu({ locale, messages, className }: CommandMenuProps) {
  const [open, setOpen] = useState(false);
  const strings = getSearchStrings(locale);
  const shortcut = useShortcutLabel();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        aria-label={strings.open}
        aria-keyshortcuts="Meta+K Control+K"
        title={`${strings.open} (${shortcut})`}
        className={cn('size-11 gap-1.5 px-0 sm:h-9 sm:w-auto sm:px-2.5', className)}
      >
        <Search aria-hidden="true" />
        <kbd
          aria-hidden="true"
          className="hidden font-mono text-[11px] leading-none font-medium text-muted-foreground sm:inline"
        >
          {shortcut}
        </kbd>
      </Button>
      <SearchDialog open={open} onOpenChange={setOpen} locale={locale} messages={messages} strings={strings} />
    </>
  );
}
