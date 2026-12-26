// Menu du haut de videobourse.fr (menu WordPress « Haut »), repris à l'identique
// dans le comparatif. À mettre à jour ici quand le menu WordPress change.
export type SiteNavItem = { label: string; href: string; external?: boolean; items?: SiteNavItem[] };

const S = 'https://videobourse.fr';
const F = `${S}/forum-trading-bourse/viewforum.php?f=`;
const BOURSE_DIRECT =
  'https://www.boursedirect.fr/fr/partenaire/video-bourse?bd_campaign=211&utm_campaign=Influence&bd_source=227&utm_source=VideoBourse&bd_annonce=13&utm_content=D%C3%A9buter%20en%20Bourse&bd_format=17&utm_medium=Sitelink&bd_term=BOURSE&utm_term=Bourse%20en%20ligne';

export const SITE_LOGO = `${S}/wp-content/uploads/2024/01/cropped-VideoBourse-2024-2-192x192.png`;

export const siteNav: SiteNavItem[] = [
  { label: 'VideoBourse', href: `${S}/` },
  { label: 'Forum', href: `${S}/forum-trading-bourse/`, items: [
    { label: 'Analyses et prévisions', href: `${F}11` },
    { label: 'Stratégies de trading', href: `${F}10` },
    { label: 'Trading automatique', href: `${F}12` },
    { label: 'Apprendre et se former', href: `${F}9` },
    { label: 'ProRealTime', href: `${F}27` },
    { label: 'Brokers et courtiers', href: `${F}13` },
    { label: 'Autres plateformes', href: `${F}17` },
    { label: 'Événements et salons', href: `${F}25` },
    { label: 'Concours de trading', href: `${F}18` },
    { label: 'BlaBla', href: `${F}14` },
  ]},
  { label: 'Formation', href: `${S}/formation-bourse-trading/`, items: [
    { label: 'Fiches de formation', href: `${S}/formation-bourse-trading/` },
    { label: 'Produits dérivés', href: `${S}/produits-derives/` },
    { label: 'Lexique de la bourse', href: `${S}/lexique-bourse/` },
    { label: 'Formations partenaires', href: `${S}/formations-partenaires/` },
    { label: 'La Structure', href: 'https://lastructure.videobourse.fr/' },
  ]},
  { label: 'Comparatif', href: '/comparatif/brokers', items: [
    { label: 'Tous les brokers', href: '/comparatif/brokers' },
    { label: 'Courtiers PEA', href: '/comparatif/courtiers-pea' },
    { label: 'Comptes-titres', href: '/comparatif/comptes-titres' },
    { label: 'Brokers CFD et Forex', href: '/comparatif/brokers-cfd-forex' },
    { label: 'Options et futures', href: '/comparatif/brokers-options-futures' },
    { label: 'Plateformes crypto', href: '/comparatif/plateformes-crypto' },
    { label: 'Assurance-vie et PER', href: '/comparatif/assurance-vie' },
    { label: 'Néobanques et banques en ligne', href: '/comparatif/neobanques' },
    { label: 'Livrets et comptes à terme', href: `${S}/livrets-comptes-a-terme/` },
    { label: "Transfert d'argent à l'étranger", href: `${S}/transfert-argent-etranger/` },
    { label: 'Comptes démo gratuits', href: '/comparatif/comptes-demo' },
  ]},
  { label: 'Outils', href: `${S}/outils-trading/`, items: [
    { label: 'Tous les outils', href: `${S}/outils-trading/` },
    { label: 'ProRealTime', href: `${S}/avis-prorealtime/` },
    { label: 'Plateformes de trading', href: `${S}/plateformes-de-trading/` },
    { label: 'Calculateur de position', href: `${S}/calculateur-taille-position/` },
    { label: 'Intérêts composés', href: `${S}/calculateur-interets-composes/` },
    { label: 'Simulateur de frais', href: '/comparatif/simulateur-frais' },
    { label: 'Calendrier économique', href: `${S}/calendrier-economique/` },
    { label: 'Cours en direct', href: `${S}/cours-de-bourse-direct/` },
    { label: 'Trading automatique', href: `${S}/trading-automatique/` },
    { label: 'IA et trading', href: `${S}/chatgpt-claude-mistral-quelle-est-la-meilleure-ia-pour-trader-les-marches/` },
  ]},
  { label: 'Contact', href: `${S}/contact-videobourse/`, items: [
    { label: 'Qui sommes-nous ?', href: `${S}/qui-sommes-nous-presentation/` },
    { label: 'Nous contacter', href: `${S}/contact-videobourse/` },
    { label: 'Devenir partenaire ou annonceur', href: `${S}/annonceurs/` },
  ]},
  { label: 'La Structure', href: `${S}/lastructure/` },
  { label: 'Trader / Investir', href: '/comparatif/brokers', items: [
    { label: 'Interactive Brokers', href: 'https://www.prorealtime.com/fr/partner-redirect/ib_offer?from=videobourse2026', external: true },
    { label: 'Bourse Direct', href: BOURSE_DIRECT, external: true },
    { label: 'Meilleur broker 2027', href: `${S}/quel-est-le-meilleur-broker-courtier-banque-neobanque-exchange-arbitrage-vous-le-dira/` },
    { label: 'Codes promo et offres', href: `${S}/code-promo-broker/` },
    { label: 'Quel courtier pour ProRealTime ?', href: `${S}/quel-courtier-pour-prorealtime/` },
    { label: 'Avis sur les courtiers', href: `${S}/quel-courtier-pour-prorealtime/`, items: [
      { label: 'Avis Interactive Brokers', href: `${S}/avis-interactive-brokers/` },
      { label: 'Avis Bourse Direct', href: `${S}/avis-bourse-direct/` },
      { label: 'Avis Saxo Banque', href: `${S}/avis-saxo-banque/` },
      { label: 'Avis XTB', href: `${S}/avis-xtb/` },
      { label: 'Avis IG', href: `${S}/avis-ig/` },
      { label: 'Avis AvaTrade', href: `${S}/avis-avatrade/` },
      { label: 'Avis Pepperstone', href: `${S}/avis-pepperstone/` },
      { label: 'Avis Darwinex', href: `${S}/avis-darwinex/` },
      { label: 'Avis eToro', href: `${S}/avis-etoro/` },
    ]},
  ]},
];

export const BANNER = {
  href: 'https://www.prorealtime.com/fr/partner_redirect.phtml?from=videobourse-header',
  logo: `${S}/wp-content/uploads/2026/12/logo-prorealtime-plateforme-trading.png`,
};
