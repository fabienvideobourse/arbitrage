import type { Broker } from '@/lib/brokers';

// Rubriques du comparatif. Par défaut, seuls les courtiers pour trader ou investir
// en bourse sont affichés ; les banques, néobanques, cryptos et assurances ont leur page.
export type GroupKey =
  | 'trade' | 'pea' | 'cto' | 'cfd' | 'derives'
  | 'crypto' | 'neobanque' | 'bank' | 'insurance' | 'all';

const cats = (b: Broker): string[] => [b.category, ...((b as any).categories || [])];
const assets = (b: Broker): string[] => (b as any).asset_classes || [];

/** Courtier en bourse ou broker : hors banques de réseau, même si elles proposent un PEA. */
export function isTradingBroker(b: Broker): boolean {
  if ((b.category as string) === 'bank') return false;
  return cats(b).includes('broker') || cats(b).includes('cfd');
}

export function inGroup(b: Broker, g: GroupKey): boolean {
  switch (g) {
    case 'all':     return true;
    case 'trade':   return isTradingBroker(b);
    case 'pea':     return isTradingBroker(b) && !!b.accounts?.includes('PEA');
    case 'cto':     return isTradingBroker(b) && !!b.accounts?.some((a) => a === 'CTO');
    case 'cfd':     return isTradingBroker(b) && cats(b).includes('cfd');
    case 'derives': return isTradingBroker(b) && (assets(b).includes('futures') || !!b.accounts?.includes('FUTURES OPTIONS'));
    default:        return cats(b).includes(g);
  }
}

/** Colonnes du tableau comparatif selon la rubrique. */
export function tableKind(g: GroupKey): string {
  if (g === 'trade' || g === 'pea' || g === 'cto' || g === 'derives' || g === 'all') return 'broker';
  return g;
}

/** Coût d'un ordre, d'après la grille du courtier. null si la donnée manque. */
export function orderCost(b: Broker, market: 'FR' | 'US' | 'EU', amount: number): { value: number; text: string } | null {
  const tiers = (b.fees as any)?.[market];
  if (!Array.isArray(tiers) || !tiers.length) return null;
  const t = tiers.find((x: any) => amount >= (x.min ?? 0) && (x.max == null || amount <= x.max));
  if (!t) return null;
  const value = t.type === 'flat' ? t.amount : (amount * t.amount) / 100;
  const dollar = /\$|USD/.test(t.label || '');
  if (value === 0) return { value, text: '0 €' };
  return { value, text: `${value.toLocaleString('fr-FR', { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 })} ${dollar ? '$' : '€'}` };
}

export function pct(v: number | null | undefined): string {
  return v == null ? '—' : `${v.toLocaleString('fr-FR')} %`;
}

export function spread(b: Broker, k: 'spread_forex' | 'spread_indices'): string {
  const v = (b.fees as any)?.[k]?.montant;
  return v == null ? '—' : `${Number(v).toLocaleString('fr-FR')} ${k === 'spread_forex' ? 'pip' : 'pt'}`;
}

export function depositText(b: Broker): string {
  return b.deposit_minimum ? `${b.deposit_minimum.toLocaleString('fr-FR')} €` : 'Aucun';
}

/** IFU : « Non » seulement quand le compte est tenu à l'étranger, sinon donnée non renseignée. */
export function ifuText(b: Broker): string {
  if (b.slug === 'interactive-brokers') return 'PEA seul';
  if ((b as any).provides_ifu) return 'Oui';
  return (b as any).is_foreign ? 'Non' : '—';
}

const PLATFORM_NAMES: Record<string, string> = {
  prt: 'ProRealTime', prorealtime: 'ProRealTime', tradingview: 'TradingView',
  metatrader: 'MetaTrader', ninjatrader: 'NinjaTrader', atas: 'ATAS', ctrader: 'cTrader', tws: 'TWS',
};
export function platformText(b: Broker): string {
  const n = (((b as any).platforms || []) as string[]).map((p) => PLATFORM_NAMES[p]).filter((p, i, a) => p && a.indexOf(p) === i);
  return n.length ? n.slice(0, 2).join(', ') : 'Maison';
}
