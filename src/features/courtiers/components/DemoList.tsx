'use client';

import { useState } from 'react';
import type { DemoAccount, DemoTag } from '@/lib/demo-accounts';

type Row = DemoAccount & { logoUrl: string | null; page: string | null; link: string };

const FILTERS: { key: DemoTag; label: string }[] = [
  { key: 'illimite', label: 'Sans date de fin' },
  { key: 'metatrader', label: 'MetaTrader' },
  { key: 'tradingview', label: 'TradingView' },
  { key: 'actions', label: 'Actions' },
  { key: 'derives', label: 'Options et futures' },
];

/** ProRealTime n'est pas dans la table des courtiers : même suivi que les liens de l'en-tête. */
export function trackDirect(d: { href?: string; name: string }) {
  if (!d.href) return;
  try {
    navigator.sendBeacon('/comparatif/api/track-click', JSON.stringify({ url: d.href, label: d.name, page: window.location.pathname, place: 'comptes-demo' }));
  } catch { /* le suivi ne doit jamais gêner la navigation */ }
}

export function DemoLink({ d, className, children }: { d: { href?: string; name: string; link: string }; className: string; children: React.ReactNode }) {
  return <a className={className} href={d.link} target='_blank' rel='noopener sponsored' onClick={() => trackDirect(d)}>{children}</a>;
}

export function DemoList({ rows }: { rows: Row[] }) {
  const [on, setOn] = useState<DemoTag | null>(null);
  const list = on ? rows.filter((r) => r.tags.includes(on)) : rows;
  return (
    <section aria-label='Liste des comptes démo'>
      <div className='vbs-demo-filters'>
        <button type='button' aria-pressed={!on} onClick={() => setOn(null)}>Tous</button>
        {FILTERS.map((f) => (
          <button key={f.key} type='button' aria-pressed={on === f.key} onClick={() => setOn(on === f.key ? null : f.key)}>{f.label}</button>
        ))}
        <span aria-live='polite'>{list.length} comptes démo</span>
      </div>
      <table className='vbs-demo'>
        <thead>
          <tr><th>Courtier ou plateforme</th><th>Durée</th><th>Capital virtuel</th><th>Plateformes et marchés</th><th>Idéal pour</th><th><span className='sr-only'>Lien</span></th></tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.slug}>
              <th scope='row'>
                {r.slug === 'prorealtime'
                  // Logo horizontal : on n'affiche que son symbole (les bougies), en entier
                  ? <i className='vbs-prt-symbol' style={{ backgroundImage: `url(${r.logoUrl})` }} aria-hidden />
                  // eslint-disable-next-line @next/next/no-img-element
                  : r.logoUrl && <img src={r.logoUrl} alt='' width={34} height={34} loading='lazy' />}
                <span>{r.page ? r.name : r.href ? <DemoLink d={r} className='vbs-demo-name'>{r.name}</DemoLink> : r.name}{r.page && <a href={r.page}>Lire l&apos;avis</a>}</span>
              </th>
              <td data-l='Durée'><span><b>{r.duration}</b>{r.durationNote && <small>{r.durationNote}</small>}</span></td>
              <td data-l='Capital virtuel'><b>{r.capital}</b></td>
              <td data-l='Plateformes'><span>{r.platforms}<small>{r.products}</small></span></td>
              <td data-l='Idéal pour'><span>{r.best}</span></td>
              <td><DemoLink d={r} className={r.partner ? 'vbs-demo-cta' : 'vbs-demo-cta is-plain'}>{r.cta ?? 'Ouvrir une démo'}</DemoLink></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
