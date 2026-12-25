'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useKBar } from 'kbar';
import { IconSearch } from '@tabler/icons-react';
import { GROUP_PAGES } from '@/lib/broker-groups-content';

const TABS = [
  { label: 'Comparatif', href: '/brokers' },
  { label: 'Simulateur de frais', href: '/simulateur-frais' },
  { label: 'Par actif', href: '/dashboard/par-actif' },
  { label: 'Conseiller IA', href: '/dashboard/conseiller-ia' },
  { label: 'Offres', href: '/dashboard/offres' },
  { label: "Vue d'ensemble", href: '/dashboard/overview' },
];

export function CompareTabs() {
  const pathname = usePathname();
  const { query } = useKBar();
  return (
    <div className='vbs-tabs'>
      <nav aria-label='Rubriques du comparatif'>
        {TABS.map((t) => {
          const on = pathname.startsWith(t.href) || (t.href === '/brokers' && (pathname === '/' || pathname.startsWith('/avis/') || GROUP_PAGES.some((g) => g.path === pathname)));
          return (
            <Link key={t.href} href={t.href} className={on ? 'is-on' : undefined} aria-current={on ? 'page' : undefined}>
              {t.label}
            </Link>
          );
        })}
      </nav>
      <button type='button' onClick={query.toggle} aria-label='Rechercher dans le comparatif'>
        <IconSearch size={16} /> <span>Rechercher</span>
      </button>
    </div>
  );
}
