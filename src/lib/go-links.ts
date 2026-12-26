import { unstable_cache } from 'next/cache';
import { supabaseAdmin } from '@/lib/supabase';

/** slug → [nom, lien affilié, lien démo]. Gardé en mémoire 5 minutes. */
export type GoMap = Record<string, [string, string, string]>;

const load = unstable_cache(
  async (): Promise<GoMap> => {
    const { data, error } = await supabaseAdmin.from('brokers').select('slug,name,affiliate_url,demo_url');
    if (error) throw new Error(error.message);
    const map: GoMap = {};
    for (const b of data ?? []) {
      if (b.affiliate_url || b.demo_url) map[b.slug] = [b.name, b.affiliate_url || '', b.demo_url || ''];
    }
    return map;
  },
  ['go-links-v1'],
  { revalidate: 300 },
);

/** Ne fait jamais échouer une page : sans liens, les boutons passent par /go comme avant. */
export async function getGoLinks(): Promise<GoMap> {
  try { return await load(); } catch (e) { console.error('go-links:', e); return {}; }
}

export function demoSource(raw: string | null): string {
  return raw?.startsWith('demo') ? raw : `demo-${raw || 'direct'}`;
}
