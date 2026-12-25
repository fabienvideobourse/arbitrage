import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { CourtiersPage } from '@/features/courtiers/components/CourtiersPage';
import { OLD_CATEGORY, TRADE_PAGE } from '@/lib/broker-groups-content';
import { groupMetadata } from '@/lib/group-metadata';

export const metadata: Metadata = groupMetadata(TRADE_PAGE);

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { category, ...rest } = await searchParams;
  const target = typeof category === 'string' ? OLD_CATEGORY[category] : undefined;
  if (target) {
    // Les liens partagés gardent leurs autres filtres
    const qs = new URLSearchParams(Object.entries(rest).filter((e): e is [string, string] => typeof e[1] === 'string')).toString();
    permanentRedirect(`https://videobourse.fr/comparatif${target}${qs ? `?${qs}` : ''}`);
  }
  return <CourtiersPage page={TRADE_PAGE} showAll={category === 'all'} />;
}
