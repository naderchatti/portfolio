'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { basePath, type Locale } from '@/lib/i18n';
import { navHref, navItems, type NavKey } from '@/components/layout/nav';

/** The locale-free current path without its trailing slash (`/`, `/lab`, `/log/some-post`). */
function useBasePath(): string {
  const path = basePath(usePathname() ?? '/');
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/** True on the home page (`/`, `/fr/`). */
function useIsHome(): boolean {
  return useBasePath() === '/';
}

/** The nav page the current route belongs to (`/log/<slug>/` counts as Log). */
function useActivePage(): NavKey | null {
  const path = useBasePath();
  return navItems.find((key) => path === `/${key}` || path.startsWith(`/${key}/`)) ?? null;
}

type NavLinksProps = {
  locale: Locale;
  labels: Record<NavKey, string>;
  /** Classes for every link; style the current one with `data-[active]:`. */
  linkClassName: string;
  /** Wrap each link in an `<li>` (the caller provides the `<ul>`). */
  listItems?: boolean;
  onNavigate?: () => void;
};

/** Primary navigation links; the current page gets `aria-current="page"` and `data-active`. */
export function NavLinks({ locale, labels, linkClassName, listItems = false, onNavigate }: NavLinksProps) {
  const active = useActivePage();

  return navItems.map((key) => {
    const isActive = active === key;
    const link = (
      <Link
        key={key}
        href={navHref(locale, key)}
        onClick={onNavigate}
        aria-current={isActive ? 'page' : undefined}
        data-active={isActive ? '' : undefined}
        className={linkClassName}
      >
        {labels[key]}
      </Link>
    );
    return listItems ? <li key={key}>{link}</li> : link;
  });
}

type HomeLinkProps = {
  href: string;
  label: string;
  className: string;
  children: ReactNode;
  onNavigate?: () => void;
};

/** Link to the home page, marked current (`aria-current`, `data-active`) on `/` and `/fr/`. */
export function HomeLink({ href, label, className, children, onNavigate }: HomeLinkProps) {
  const home = useIsHome();
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={home ? 'page' : undefined}
      data-active={home ? '' : undefined}
      onClick={onNavigate}
      className={className}
    >
      {children}
    </Link>
  );
}
