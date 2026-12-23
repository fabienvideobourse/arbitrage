"use client";

import { brokerPageUrl } from '@/lib/broker-page';
import PageContainer from '@/components/layout/page-container';
import brokersData from '@/data/brokers.json';
import { Broker, computeOverallScore, scoreTailwind } from '@/lib/brokers';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { IconTrendingUp, IconShield, IconCurrencyBitcoin, IconHome, IconBolt, IconBuildingBank, IconChartBar } from '@tabler/icons-react';

// Champs Supabase non typés dans Broker
type BrokerRow = Broker & {
  categories?: string[];
  asset_classes?: string[];
  is_visible?: boolean;
};

const has = (arr: string[] | undefined, ...values: string[]) =>
  (arr ?? []).some((v) => values.includes(v.toLowerCase()));
const hasMarket = (b: BrokerRow, re: RegExp) => (b.markets_available ?? []).some((m) => re.test(m));
const inCategory = (b: BrokerRow, ...cats: string[]) => cats.includes(b.category) || has(b.categories, ...cats);

// Chaque type d'actif lit les données réelles de la base (asset_classes, categories, comptes, marchés)
const ASSET_TYPES: { slug: string; label: string; icon: typeof IconChartBar; match: (b: BrokerRow) => boolean }[] = [
  { slug: "etf",         label: "ETF / Trackers",         icon: IconChartBar,        match: (b) => has(b.asset_classes, 'etf') || hasMarket(b, /\bETF\b/i) },
  { slug: "actions-fr",  label: "Actions françaises",     icon: IconTrendingUp,      match: (b) => has(b.asset_classes, 'actions') && (has(b.accounts, 'pea') || hasMarket(b, /euronext/i)) },
  { slug: "actions-us",  label: "Actions US",             icon: IconTrendingUp,      match: (b) => has(b.asset_classes, 'actions') && hasMarket(b, /nasdaq|nyse|us\b|actions us|marches us/i) },
  { slug: "obligations", label: "Obligations",            icon: IconShield,          match: (b) => has(b.asset_classes, 'obligations') },
  { slug: "av",          label: "Assurance-vie",          icon: IconBuildingBank,    match: (b) => has(b.accounts, 'av') || has(b.asset_classes, 'assurance-vie') || inCategory(b, 'insurance') },
  { slug: "crypto",      label: "Crypto-actifs",          icon: IconCurrencyBitcoin, match: (b) => inCategory(b, 'crypto') || has(b.asset_classes, 'crypto') },
  { slug: "scpi",        label: "SCPI / Immobilier",      icon: IconHome,            match: (b) => inCategory(b, 'scpi') || hasMarket(b, /scpi/i) },
  { slug: "cfd",         label: "CFD / Produits dérivés", icon: IconBolt,            match: (b) => inCategory(b, 'cfd') || has(b.asset_classes, 'cfd', 'futures', 'options') },
];

export default function ParActifPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [allBrokers, setAllBrokers] = useState<BrokerRow[]>(brokersData as unknown as BrokerRow[]);

  // Données à jour depuis Supabase (le JSON statique ne sert que de secours)
  useEffect(() => {
    fetch('/api/brokers')
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data) && data.length > 0) setAllBrokers(data as BrokerRow[]); })
      .catch(() => {});
  }, []);

  const asset = ASSET_TYPES.find(a => a.slug === selected);
  const filtered = asset
    ? allBrokers
        .filter((b) => b.is_visible !== false && asset.match(b))
        .sort((a, z) => computeOverallScore(z) - computeOverallScore(a))
    : [];

  return (
    <PageContainer scrollable>
      <div className="flex flex-1 flex-col space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Par type d&apos;actif</h2>
        <p className="text-muted-foreground">Sélectionnez un actif pour voir les courtiers les plus adaptés.</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {ASSET_TYPES.map(({ slug, label, icon: Icon }) => (
            <button key={slug} onClick={() => setSelected(selected === slug ? null : slug)}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all hover:shadow-sm ${
                selected === slug ? 'border-primary bg-primary/5 shadow-sm' : 'border-border hover:border-primary/40'
              }`}>
              <Icon className={`size-5 ${selected === slug ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`text-sm font-medium ${selected === slug ? 'text-primary' : 'text-foreground'}`}>{label}</span>
            </button>
          ))}
        </div>

        {asset && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{filtered.length} intermédiaire{filtered.length > 1 ? 's' : ''} pour {asset.label}</h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((b, i) => (
                  <a key={b.id} href={brokerPageUrl(b.slug)}
                  className="flex items-center gap-4 rounded-xl border border-border p-4 transition-all hover:border-primary/40 hover:shadow-sm">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{b.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{b.tagline}</p>
                  </div>
                  <span className={`text-lg font-bold ${scoreTailwind(computeOverallScore(b))}`}>
                    {computeOverallScore(b).toFixed(1)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
