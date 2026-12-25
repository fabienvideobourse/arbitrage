import type { Metadata } from 'next';
import type { GroupPage } from '@/lib/broker-groups-content';

const IMAGE = 'https://framerusercontent.com/images/cB9wgyzc0EYXTdSFxeCpMyXx7zg.png';

export function groupMetadata(p: GroupPage): Metadata {
  const url = `https://videobourse.fr/comparatif${p.path}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'fr_FR', siteName: 'VideoBourse', title: p.title, description: p.description, url, images: [{ url: IMAGE, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [IMAGE] },
  };
}
