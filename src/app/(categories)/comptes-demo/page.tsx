import Link from 'next/link';
import type { Metadata } from 'next';
import PageContainer from '@/components/layout/page-container';
import { DemoLink, DemoList } from '@/features/courtiers/components/DemoList';
import { OffersSignup } from '@/features/courtiers/components/OffersSignup';
import { DEMO_ACCOUNTS, DEMO_CHECKED, DEMO_FAQ, DEMO_PICKS } from '@/lib/demo-accounts';
import { brokerPageUrl } from '@/lib/broker-page';
import { getVisibleBrokers } from '@/lib/brokers-server';

const URL_PAGE = 'https://videobourse.fr/comparatif/comptes-demo';
const TITLE = 'Compte démo trading 2027 : comparatif gratuit | VideoBourse';
const DESCRIPTION = "Comparez les comptes démo de trading gratuits : durée, capital virtuel, plateformes et marchés chez ProRealTime, XTB, AvaTrade, IG, Pepperstone et d'autres.";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_PAGE },
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'VideoBourse', title: TITLE, description: DESCRIPTION, url: URL_PAGE, images: [{ url: 'https://framerusercontent.com/images/cB9wgyzc0EYXTdSFxeCpMyXx7zg.png', width: 1200, height: 630 }] },
};

export default async function Page() {
  const brokers = await getVisibleBrokers();
  const rows = DEMO_ACCOUNTS.map((d) => {
    const b = brokers.find((x) => x.slug === d.slug);
    return {
      ...d,
      logoUrl: d.logo ?? ((b as any)?.logo_url as string | undefined) ?? null,
      page: d.page ?? (b ? brokerPageUrl(d.slug) : null),
      link: d.href ?? `/comparatif/go/${d.slug}/demo?src=demo-page`,
    };
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://videobourse.fr/' },
        { '@type': 'ListItem', position: 2, name: 'Comparatif', item: 'https://videobourse.fr/comparatif/brokers' },
        { '@type': 'ListItem', position: 3, name: 'Comptes démo', item: URL_PAGE },
      ] },
      { '@type': 'ItemList', name: 'Comptes démo de trading', numberOfItems: rows.length,
        itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: `Compte démo ${r.name}` })) },
      { '@type': 'FAQPage', mainEntity: DEMO_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };

  return (
    <PageContainer scrollable>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className='flex flex-1 flex-col space-y-4'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Comptes démo de trading 2027 : le comparatif</h1>
          <p className='vbs-lead'>Entraînez-vous avec de l&apos;argent fictif avant de risquer le vôtre. Durée, capital virtuel, plateformes : voici les {rows.length} comptes démo gratuits à connaître. Nos partenaires apparaissent en premier.</p>
        </div>

        <section className='vbs-picks is-5' aria-label='Notre sélection de comptes démo'>
          {DEMO_PICKS.map((p) => {
            const r = rows.find((x) => x.slug === p.slug)!;
            return (
              <div key={p.slug}>
                <span>{p.profile}</span>
                <DemoLink d={r} className='vbs-pick-name'>{r.name}</DemoLink>
                {r.page && <a className='vbs-pick-avis' href={r.page}>{r.pageLabel ?? "Lire l'avis"}</a>}
                <p>{p.why}</p>
                <small>{r.duration === 'Illimitée' ? 'Durée illimitée' : r.duration}, {r.capital} fictifs</small>
                <DemoLink d={r} className='vbs-pick-cta'>{r.cta ?? 'Ouvrir une démo'}</DemoLink>
              </div>
            );
          })}
        </section>

        <DemoList rows={rows} />

        <OffersSignup />

        <div className='vbs-guide'>
          <section>
            <h2>Comment choisir son compte démo ?</h2>
            <p><b>La durée d&apos;abord.</b> Trois semaines suffisent pour découvrir une plateforme, pas pour juger une stratégie. Pour cela, prenez un compte démo sans date de fin.</p>
            <p><b>Un capital réaliste ensuite.</b> S&apos;entraîner avec 100 000 € quand on compte déposer 2 000 € fausse tout. Si vous ne pouvez pas régler le montant, calculez vos positions comme si vous n&apos;aviez que votre vrai capital.</p>
            <p><b>La bonne plateforme enfin.</b> Choisissez celle que vous utiliserez en réel : MetaTrader pour un robot, TradingView ou ProRealTime pour l&apos;analyse graphique, TWS pour les options et les futures.</p>
          </section>
          <section>
            <h2>Bien utiliser sa démo avant de passer au réel</h2>
            <p>Fixez vos règles (marchés, horaires, risque par trade) et notez chaque position. Passez au réel quand vous avez suivi ces règles sur plusieurs dizaines de trades, puis commencez avec la plus petite taille possible. Les CFD sont des produits complexes : la majorité des particuliers y perdent de l&apos;argent.</p>
          </section>
          <section>
            <h2>Questions fréquentes</h2>
            {DEMO_FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </section>
          <section>
            <h2>Pour aller plus loin</h2>
            <p>
              <Link href='/brokers' prefetch={false}>Comparatif des brokers et courtiers</Link>,{' '}
              <a href='https://videobourse.fr/interactive-brokers-compte-demo/'>le compte démo Interactive Brokers en détail</a>,{' '}
              <a href='https://videobourse.fr/code-promo-broker/'>codes promo et offres des courtiers</a>,{' '}
              <a href='https://videobourse.fr/debuter-en-bourse-trading/'>débuter en bourse</a> et{' '}
              <a href='https://videobourse.fr/forum-trading-bourse/viewforum.php?f=13'>questions aux membres du forum</a>.
            </p>
            <p className='vbs-maj'>Conditions relevées le {DEMO_CHECKED}. Elles changent souvent : confirmez-les sur le site du courtier.</p>
          </section>
        </div>
      </div>
    </PageContainer>
  );
}
