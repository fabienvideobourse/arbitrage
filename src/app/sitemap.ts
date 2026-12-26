import { MetadataRoute } from 'next';
import { supabaseAdmin as supabase } from '@/lib/supabase';
import { AVIS_PAGES } from '@/lib/broker-page';
import { GROUP_PAGES } from '@/lib/broker-groups-content';

const BASE = 'https://videobourse.fr/comparatif';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Pages statiques
  const staticPages: MetadataRoute.Sitemap = [
    ...GROUP_PAGES.map((g) => ({
      url: `${BASE}${g.path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: g.key === 'trade' ? 1.0 : 0.9,
    })),
    { url: `${BASE}/comptes-demo`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    {
      url: `${BASE}/simulateur-frais`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/dashboard/etf`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/dashboard/conseiller-ia`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  // Pages dynamiques — une URL par courtier
  let brokerPages: MetadataRoute.Sitemap = [];
  try {
    const { data } = await supabase
      .from('brokers')
      .select('slug, updated_at, is_visible')
      .eq('is_visible', true)
      .order('score_overall', { ascending: false });

    if (data && data.length > 0) {
      // Les courtiers qui ont une page « Avis » sont dans le sitemap du site
      brokerPages = data.filter((b) => !AVIS_PAGES[b.slug]).map((b) => ({
        url: `${BASE}/avis/${b.slug}`,
        lastModified: b.updated_at ? new Date(b.updated_at) : now,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      }));
    }
  } catch {
    // Si Supabase inaccessible au build, on génère quand même les pages statiques
  }

  return [...staticPages, ...brokerPages];
}