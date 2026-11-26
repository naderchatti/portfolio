import type { ReactNode } from 'react';
import '@/app/globals.css';
import { LocaleRoot, localeRootMetadata, localeViewport } from '@/components/pages/locale-root';

export const metadata = localeRootMetadata('en');
export const viewport = localeViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <LocaleRoot lang="en">{children}</LocaleRoot>;
}
