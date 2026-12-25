import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CourtiersPage } from '@/features/courtiers/components/CourtiersPage';
import { groupByPath } from '@/lib/broker-groups-content';
import { groupMetadata } from '@/lib/group-metadata';

type Props = { params: Promise<{ categorie: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = groupByPath((await params).categorie);
  return page ? groupMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const page = groupByPath((await params).categorie);
  if (!page) notFound();
  return <CourtiersPage page={page} />;
}
