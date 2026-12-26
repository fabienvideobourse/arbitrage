import Link from 'next/link';
import PageContainer from '@/components/layout/page-container';
import { BrokerFilters } from './BrokerFilters';
import { BrokerGrid } from './BrokerGrid';
import { OffersSignup } from './OffersSignup';
import { brokerPageUrl } from '@/lib/broker-page';
import { computeOverallScore } from '@/lib/brokers';
import { inGroup, orderCost, spread, type GroupKey } from '@/lib/broker-groups';
import { GROUP_PAGES, TOP_PICKS, type GroupPage } from '@/lib/broker-groups-content';
import { forGroup } from '@/lib/group-data';
import { getVisibleBrokers } from '@/lib/brokers-server';

const BASE = 'https://videobourse.fr/comparatif';

export async function CourtiersPage({ page, showAll = false }: { page: GroupPage; showAll?: boolean }) {
  const group: GroupKey = showAll ? 'all' : page.key;
  const all = await getVisibleBrokers();
  const brokers = all.filter((b) => inGroup(b, group)).sort((a, z) => computeOverallScore(z) - computeOverallScore(a)).map((b) => forGroup(b, group));
  const isMain = page.key === 'trade' && !showAll;
  const updated = brokers.map((b) => (b as any).updated_at as string).filter(Boolean).sort().pop();

  const picks = isMain
    ? TOP_PICKS.map((p) => ({ ...p, broker: all.find((b) => b.slug === p.slug) })).filter((p) => p.broker)
    : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://videobourse.fr/' },
          { '@type': 'ListItem', position: 2, name: 'Comparatif', item: `${BASE}/brokers` },
          ...(isMain || showAll ? [] : [{ '@type': 'ListItem', position: 3, name: page.tab, item: `${BASE}${page.path}` }]),
        ],
      },
      {
        '@type': 'ItemList',
        name: page.h1,
        numberOfItems: brokers.length,
        itemListElement: brokers.map((b, i) => ({
          '@type': 'ListItem', position: i + 1, name: b.name,
          url: new URL(brokerPageUrl(b.slug), 'https://videobourse.fr').href,
        })),
      },
      ...(page.faq.length && !showAll ? [{
        '@type': 'FAQPage',
        mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }] : []),
    ],
  };

  return (
    <PageContainer scrollable>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className='flex flex-1 flex-col space-y-4'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>{showAll ? 'Tous les acteurs du comparatif' : page.h1}</h1>
          <p className='vbs-lead'>{page.lead}</p>
        </div>

        <nav className='vbs-cats' aria-label='Rubriques du comparatif'>
          {GROUP_PAGES.map((g) => (
            <Link key={g.key} href={g.path} prefetch={false} aria-current={!showAll && g.key === page.key ? 'page' : undefined}>{g.tab}</Link>
          ))}
          <Link href='/comptes-demo' prefetch={false}>Comptes démo</Link>
          <Link href='/brokers?category=all' prefetch={false} aria-current={showAll ? 'page' : undefined}>Tout afficher</Link>
        </nav>

        {picks.length > 0 && (
          <section className='vbs-picks is-5' aria-label='Notre sélection par profil'>
            {picks.map(({ slug, profile, why, broker }) => {
              const paris = orderCost(broker!, 'FR', 1000);
              const isCfd = slug === 'pepperstone' || slug === 'avatrade';
              return (
                <div key={slug}>
                  <span>{profile}</span>
                  <a className='vbs-pick-name' href={brokerPageUrl(slug)}>{broker!.name}</a>
                  <p>{why}</p>
                  <small>{isCfd ? `EUR/USD dès ${spread(broker!, 'spread_forex')}, ${slug === 'avatrade' ? 'sans' : 'hors'} commission` : paris ? `Ordre de 1 000 € à Paris : ${paris.text}` : ''}</small>
                  <a className='vbs-pick-cta' href={`/comparatif/go/${slug}?src=selection`} target='_blank' rel='noopener sponsored'>Ouvrir un compte</a>
                </div>
              );
            })}
          </section>
        )}

        <div className='flex flex-col gap-6 lg:flex-row w-full overflow-x-clip'>
          <BrokerFilters group={group} />
          <BrokerGrid key={group} group={group} initialBrokers={brokers} />
        </div>

        {isMain && <OffersSignup />}

        {!showAll && (
          <div className='vbs-guide'>
            {page.sections.map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                {s.p.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}
              </section>
            ))}
            {page.faq.length > 0 && (
              <section>
                <h2>Questions fréquentes</h2>
                {page.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </section>
            )}
            <section>
              <h2>Pour aller plus loin</h2>
              {page.links && <p>{page.links.map((l, i) => <span key={l.u}>{i > 0 && ', '}<a href={l.u}>{l.t}</a></span>)}.</p>}
              <p>
                <a href='https://videobourse.fr/quel-est-le-meilleur-broker-courtier-banque-neobanque-exchange-arbitrage-vous-le-dira/'>Meilleur broker 2027 selon votre profil</a>,{' '}
                <a href='https://videobourse.fr/code-promo-broker/'>codes promo et offres des courtiers</a>,{' '}
                <a href='https://videobourse.fr/quel-courtier-pour-prorealtime/'>quel courtier pour ProRealTime</a>,{' '}
                <Link href='/comptes-demo' prefetch={false}>comptes démo de trading</Link> et{' '}
                <a href='https://videobourse.fr/forum-trading-bourse/viewforum.php?f=13'>avis des membres sur le forum</a>.
              </p>
              {updated && <p className='vbs-maj'>Données mises à jour le {new Date(updated).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })}.</p>}
            </section>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
