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
    { label: 'Analyses, Prévisions…', href: `${F}11` },
    { label: 'Trading Automatique', href: `${F}12` },
    { label: 'Stratégies de Trading', href: `${F}10` },
    { label: 'Apprendre / Formation', href: `${F}9` },
    { label: 'Brokers et Courtiers', href: `${F}13` },
    { label: 'Evénements', href: `${F}25` },
    { label: 'BlaBla', href: `${F}14` },
    { label: 'Concours, Compétitions, Championnats…', href: `${F}18` },
    { label: 'ProRealTime', href: `${F}27` },
    { label: 'Autres Plateformes', href: `${F}17` },
    { label: 'Faites Bouger VideoBourse!', href: `${F}8` },
    { label: 'Autres Sites Intéressants', href: `${F}7` },
  ]},
  { label: 'Formation', href: `${S}/formation-bourse-trading/`, items: [
    { label: 'Fiches de Formation', href: `${S}/formation-bourse-trading/` },
    { label: 'La Structure', href: 'https://lastructure.videobourse.fr/' },
    { label: 'Formations partenaires', href: `${S}/formations-partenaires/` },
    { label: 'Comptes Démos Trading', href: `${S}/brokers-et-courtiers/compte-demo/` },
  ]},
  { label: 'Comparatif (bêta)', href: '/comparatif/dashboard/courtiers' },
  { label: 'Outils', href: `${S}/cours-de-bourse-direct/`, items: [
    { label: 'Plateformes', href: `${S}/plateformes-de-trading/`, items: [
      { label: 'ProRealTime', href: `${S}/plateformes-de-trading/prorealtime/` },
    ]},
    { label: 'Le trading automatique : principes, outils et risques', href: `${S}/trading-automatique/`, items: [
      { label: "Analyses Techniques via l'Intelligence Artificielle [Lutessia]", href: `${S}/analyses-techniques-via-intelligence-artificielle-lutessia/` },
      { label: 'Service de Programmation', href: `${S}/service-de-programmation/` },
      { label: 'Social Trading', href: `${S}/social-trading/` },
    ]},
    { label: 'Cours en Direct', href: `${S}/cours-de-bourse-direct/` },
    { label: 'Comparateur de Spread', href: `${S}/comparateur-de-spread/` },
    { label: 'Service de Programmation', href: `${S}/service-de-programmation/` },
  ]},
  { label: 'Contact', href: `${S}/contact-videobourse/`, items: [
    { label: 'Qui sommes-nous ?', href: `${S}/qui-sommes-nous-presentation/` },
    { label: 'Contacter VideoBourse', href: `${S}/contact-videobourse/` },
    { label: 'Devenir partenaire ou annonceur sur VideoBourse', href: `${S}/annonceurs/` },
  ]},
  { label: 'La Structure', href: `${S}/lastructure/` },
  { label: 'Trader / Investir', href: '/comparatif/dashboard/courtiers', items: [
    { label: 'Interactive Brokers', href: 'https://www.prorealtime.com/fr/partner-redirect/ib_offer?from=videobourse2026', external: true },
    { label: 'Bourse Direct', href: BOURSE_DIRECT, external: true },
    { label: 'Guides courtiers', href: `${S}/quel-courtier-pour-prorealtime/`, items: [
      { label: 'Quel courtier pour ProRealTime ?', href: `${S}/quel-courtier-pour-prorealtime/` },
      { label: 'Avis Bourse Direct', href: `${S}/avis-bourse-direct/` },
      { label: 'Avis Interactive Brokers', href: `${S}/avis-interactive-brokers/` },
      { label: 'Avis Saxo Banque', href: `${S}/avis-saxo-banque/` },
      { label: 'Avis XTB', href: `${S}/avis-xtb/` },
      { label: 'Avis IG', href: `${S}/avis-ig/` },
      { label: 'Avis AvaTrade', href: `${S}/avis-avatrade/` },
      { label: 'Fiche Pepperstone', href: '/comparatif/dashboard/courtiers/pepperstone' },
      { label: 'Fiche Darwinex', href: '/comparatif/dashboard/courtiers/darwinex' },
      { label: 'Fiche eToro', href: '/comparatif/dashboard/courtiers/etoro' },
      { label: 'Meilleur broker 2027', href: `${S}/quel-est-le-meilleur-broker-courtier-banque-neobanque-exchange-arbitrage-vous-le-dira/` },
    ]},
  ]},
];

export const BANNER = {
  href: 'https://www.prorealtime.com/fr/partner_redirect.phtml?from=videobourse-header',
  src: `${S}/wp-content/uploads/2026/12/banniere-prorealtime-plateforme-trading-analyse-scaled.webp`,
  mobileSrc: `${S}/wp-content/uploads/2026/05/ProRealTime.webp`,
  alt: "ProRealTime, plateforme de trading et d'analyse technique notée 4,8/5 : testez ProRealTime Web et Mobile gratuitement",
};
