import { unstable_cache } from 'next/cache';
import { supabaseAdmin } from '@/lib/supabase';
import type { Broker } from '@/lib/brokers';
import { currentOffer } from '@/lib/offers';

// Champs utiles à la liste : évite d'envoyer les fiches complètes au navigateur.
const FIELDS = 'id,slug,name,category,categories,website,logo_url,tagline,deposit_minimum,accounts,country,founded,trustpilot_score,trustpilot_count,score_overall,score_fees,score_reliability,score_ux,score_envergure,score_support,pros,cons,fees,custody_fee,custody_fee_details,inactivity_fee,currency_fee,withdrawal_fee,account_closing_fee,is_partner,partner_rank,demo_url,offer,asset_classes,level,is_foreign,provides_ifu,platforms,has_dca,has_fractions,updated_at';

export const getVisibleBrokers = unstable_cache(
  async (): Promise<Broker[]> => {
    const { data, error } = await supabaseAdmin.from('brokers').select(FIELDS).eq('is_visible', true);
    if (error) throw new Error(error.message);
    return (data || []).map((b: any) => ({ ...b, offer: currentOffer(b.offer) })) as unknown as Broker[];
  },
  ['courtiers-visibles-v3'],
  { revalidate: 300 },
);
