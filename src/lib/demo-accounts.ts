// Page /comptes-demo. Ordre : ProRealTime, puis les courtiers partenaires, puis les autres.
// Conditions relevées sur les sites des courtiers et la presse spécialisée en décembre 2026.
export type DemoTag = 'illimite' | 'metatrader' | 'tradingview' | 'actions' | 'derives';

export type DemoAccount = {
  slug: string;
  name: string;
  /** Lien direct si le nom n'est pas dans la table brokers. */
  href?: string;
  logo?: string;
  /** Page VideoBourse, si le nom n'est pas dans la table brokers. */
  page?: string;
  pageLabel?: string;
  duration: string;
  durationNote?: string;
  capital: string;
  platforms: string;
  products: string;
  best: string;
  cta?: string;
  partner: boolean;
  tags: DemoTag[];
};

export const DEMO_CHECKED = '26 décembre 2026';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { slug: 'prorealtime', name: 'ProRealTime', partner: true,
    href: 'https://www.prorealtime.com/fr/partner_redirect.phtml?from=videobourse-header',
    logo: 'https://videobourse.fr/wp-content/uploads/2026/12/logo-prorealtime-plateforme-trading.png',
    page: 'https://videobourse.fr/plateformes-de-trading/prorealtime/', pageLabel: 'Notre présentation',
    duration: 'Illimitée', capital: '30 000 €', platforms: 'ProRealTime Web et Mobile',
    products: 'Actions, indices, forex, futures', best: "S'entraîner avec de vrais outils d'analyse, sans choisir de courtier",
    cta: 'Essayer gratuitement', tags: ['illimite', 'actions', 'derives'] },
  { slug: 'xtb', name: 'XTB', partner: true,
    duration: '30 jours', durationNote: 'Prolongeable sur demande', capital: '100 000 €', platforms: 'xStation 5 (web, ordinateur, mobile)',
    products: 'CFD sur indices, forex, actions, ETF', best: 'Débuter sur une plateforme simple, en français', tags: ['actions'] },
  { slug: 'avatrade', name: 'AvaTrade', partner: true,
    duration: '21 jours', durationNote: 'Prolongeable sur demande', capital: '100 000 $', platforms: 'MetaTrader 4 et 5, WebTrader, AvaOptions',
    products: 'CFD, forex, options sur devises', best: 'Tester MetaTrader et les options sur devises', tags: ['metatrader', 'derives'] },
  { slug: 'ig', name: 'IG', partner: true,
    duration: 'Illimitée', capital: '10 000 €', platforms: 'IG Web et Mobile, MetaTrader 4',
    products: 'CFD, barrières, options', best: "S'exercer longtemps, avec un capital réaliste", tags: ['illimite', 'metatrader', 'derives'] },
  { slug: 'pepperstone', name: 'Pepperstone', partner: true,
    duration: '60 jours', durationNote: 'TradingView et cTrader : tant que vous vous connectez tous les 90 jours', capital: 'Au choix',
    platforms: 'MetaTrader 4 et 5, TradingView, cTrader', products: 'CFD et forex',
    best: 'Tester un robot de trading ou trader depuis TradingView', tags: ['metatrader', 'tradingview'] },
  { slug: 'interactive-brokers', name: 'Interactive Brokers', partner: true,
    duration: 'Permanente', durationNote: 'Pour les clients ; essai gratuit possible sans compte', capital: '1 000 000 $',
    platforms: 'TWS, IBKR Desktop, IBKR Mobile', products: 'Actions, options, futures, forex',
    best: 'Simuler des options et des futures cotés', cta: "Voir l'offre", tags: ['illimite', 'actions', 'derives'] },
  { slug: 'saxo-banque', name: 'Saxo Banque', partner: true,
    duration: '20 jours', capital: '100 000 $', platforms: 'SaxoTrader', products: 'Actions, ETF, options, futures, CFD',
    best: 'Découvrir une plateforme haut de gamme', tags: ['actions', 'derives'] },
  { slug: 'etoro', name: 'eToro', partner: true,
    duration: 'Illimitée', capital: '100 000 $', platforms: 'eToro Web et Mobile', products: 'Actions, ETF, cryptos, CFD',
    best: 'Essayer le copy trading sans risque', tags: ['illimite', 'actions'] },
  { slug: 'activtrades', name: 'ActivTrades', partner: true,
    duration: '30 jours', durationNote: 'Vous pouvez en rouvrir un ensuite', capital: 'Au choix', platforms: 'ActivTrader, MetaTrader 4 et 5',
    products: 'CFD et forex', best: 'Comparer MetaTrader et une plateforme maison', tags: ['metatrader'] },
  { slug: 'darwinex', name: 'Darwinex', partner: true,
    duration: 'Illimitée', durationNote: 'Fermée après 20 jours sans connexion', capital: 'Au choix', platforms: 'MetaTrader 4 et 5',
    products: 'CFD, forex', best: 'Valider un robot avant de le faire noter', tags: ['illimite', 'metatrader'] },
  { slug: 'wh-selfinvest', name: 'WH SelfInvest', partner: true,
    duration: 'Permanente', durationNote: 'Avec un compte ouvert ; durée non précisée sinon', capital: 'Non précisé', platforms: 'NanoTrader',
    products: 'Futures, CFD, forex', best: 'Trader les futures avec des stratégies prêtes', tags: ['derives'] },
  { slug: 'cmc-markets', name: 'CMC Markets', partner: false,
    duration: 'Illimitée', durationNote: 'CFD sur actions limités à 30 jours', capital: '10 000 €', platforms: 'Next Generation, MetaTrader 4',
    products: 'CFD et forex', best: 'Suivre beaucoup de marchés', tags: ['illimite', 'metatrader'] },
  { slug: 'capital-com', name: 'Capital.com', partner: false,
    duration: 'Illimitée', capital: 'Non précisé', platforms: 'Capital.com, MetaTrader, TradingView', products: 'CFD et forex',
    best: 'Une application mobile simple', tags: ['illimite', 'metatrader', 'tradingview'] },
  { slug: 'trading-212', name: 'Trading 212', partner: false,
    duration: 'Illimitée', capital: '50 000 $', platforms: 'Trading 212 Web et Mobile', products: 'Actions, ETF, CFD',
    best: "S'entraîner à investir en actions", tags: ['illimite', 'actions'] },
  { slug: 'plus500', name: 'Plus500', partner: false,
    duration: 'Illimitée', capital: '40 000 €', platforms: 'Plus500 WebTrader', products: 'CFD et forex',
    best: 'Prendre en main les CFD', tags: ['illimite'] },
  { slug: 'ic-markets', name: 'IC Markets', partner: false,
    duration: 'Illimitée', durationNote: 'Fermée après 30 jours sans utilisation', capital: 'Au choix', platforms: 'MetaTrader 4 et 5, cTrader',
    products: 'CFD et forex', best: 'Tester un scalping à spreads serrés', tags: ['illimite', 'metatrader'] },
  { slug: 'swissquote', name: 'Swissquote', partner: false,
    duration: 'Non précisée', capital: "Jusqu'à 100 000 $", platforms: 'CFXD, MetaTrader', products: 'Forex et CFD',
    best: 'Découvrir le forex auprès d\'une banque suisse', tags: ['metatrader'] },
];

export const DEMO_PICKS: { slug: string; profile: string; why: string }[] = [
  { slug: 'prorealtime', profile: 'Pour analyser et s\'entraîner', why: 'Portefeuille virtuel sans limite de durée, dans la plateforme elle-même.' },
  { slug: 'interactive-brokers', profile: 'Pour les options et les futures', why: 'Simulateur inclus avec le compte, et offre commune avec ProRealTime.' },
  { slug: 'xtb', profile: 'Pour débuter', why: 'xStation en français, avec un accès rapide aux principaux marchés.' },
  { slug: 'avatrade', profile: 'Pour MetaTrader et les options', why: 'MetaTrader 4 et 5, plus AvaOptions pour les options sur devises.' },
  { slug: 'ig', profile: 'Pour prendre son temps', why: 'Aucune limite de durée et un capital de départ réaliste.' },
];

export const DEMO_FAQ: { q: string; a: string }[] = [
  { q: 'Quel est le meilleur compte démo de trading gratuit ?', a: "Pour s'entraîner à l'analyse sans limite de durée, le portefeuille virtuel de ProRealTime. Pour découvrir un courtier : XTB si vous débutez, AvaTrade pour MetaTrader et les options sur devises, IG pour un compte démo sans date de fin." },
  { q: 'Quels comptes démo sont illimités ?', a: "ProRealTime, IG, eToro, CMC Markets, Capital.com, Trading 212 et Plus500 n'affichent pas de date de fin. Chez Darwinex et IC Markets, le compte démo reste ouvert tant que vous l'utilisez." },
  { q: 'Peut-on gagner de l\'argent avec un compte démo ?', a: 'Non. Les gains comme les pertes sont fictifs et ne peuvent pas être retirés.' },
  { q: 'Un compte démo reflète-t-il le trading réel ?', a: "En partie. Les cours sont proches du réel, mais les ordres sont exécutés plus facilement qu'en réel et vous ne ressentez pas la pression d'une vraie perte. Passez ensuite au réel avec de petites tailles." },
  { q: 'Que faire quand le compte démo expire ?', a: 'Demandez une prolongation au support : XTB et AvaTrade l\'acceptent. Chez ActivTrades, vous pouvez rouvrir un nouveau compte démo.' },
  { q: 'Quel compte démo pour tester un robot de trading ?', a: 'Un compte MetaTrader 5 chez Pepperstone, AvaTrade, ActivTrades ou Darwinex. Laissez tourner le robot plusieurs semaines et comparez les résultats à votre backtest.' },
];
