import type { GroupKey } from '@/lib/broker-groups';

export type GroupPage = {
  key: GroupKey;
  /** Adresse sous /comparatif. */
  path: string;
  tab: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: { h2: string; p: string[] }[];
  faq: { q: string; a: string }[];
};

const YEAR = 2027;

export const GROUP_PAGES: GroupPage[] = [
  {
    key: 'trade', path: '/brokers', tab: 'Tous les brokers',
    title: `Comparatif brokers et courtiers en bourse ${YEAR} : frais et avis | VideoBourse`,
    description: `Comparez les brokers et courtiers en bourse accessibles en France : coût d'un ordre, frais de change, PEA, CFD, options, futures, plateformes et fiscalité.`,
    h1: `Comparatif des brokers et courtiers en bourse ${YEAR}`,
    lead: `Frais réels, produits, plateformes et fiscalité : trouvez le courtier adapté à votre façon d'investir ou de trader. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Comment choisir son courtier en bourse ?', p: [
        `Partez de ce que vous voulez faire. Pour investir à long terme en actions et ETF européens, regardez d'abord le PEA et le coût d'un ordre à Paris. Pour les actions américaines, les frais de change pèsent souvent plus que la commission : 0,5 % de change sur 1 000 €, c'est 5 € à l'achat, et autant à la vente.`,
        `Pour trader activement, la plateforme, la qualité d'exécution et le coût total (commission, spread, frais de nuit) comptent davantage que l'offre de bienvenue. Pensez aussi à la fiscalité : un courtier qui fournit un IFU prépare votre déclaration, alors qu'un compte ouvert à l'étranger se déclare chaque année avec le formulaire 3916.`,
      ] },
      { h2: 'Comment sont notés les courtiers ?', p: [
        `La note sur 10 est la moyenne de cinq critères : frais, fiabilité, interface, envergure de l'offre et support. VideoBourse perçoit une rémunération de certains courtiers quand un compte est ouvert depuis ses liens, et la sélection par profil en haut de page est un choix de la rédaction. Les frais viennent des grilles tarifaires des courtiers : vérifiez-les sur leur site avant d'ouvrir un compte, car elles changent régulièrement.`,
      ] },
    ],
    faq: [
      { q: 'Quelle différence entre un broker et un courtier ?', a: `Aucune : « broker » est le mot anglais pour « courtier ». En France, on dit plutôt courtier pour les actions et le PEA, et broker pour le trading de CFD, de forex ou de futures.` },
      { q: 'Quel est le courtier en bourse le moins cher ?', a: `Cela dépend de la taille de vos ordres et des marchés. Certains courtiers ne prennent aucune commission sur les actions, mais facturent le change sur les titres américains. Comparez le coût d'un ordre à Paris, d'un ordre aux États-Unis et les frais de change dans le tableau.` },
      { q: 'Peut-on avoir plusieurs courtiers ?', a: `Oui. Vous pouvez ouvrir autant de comptes-titres que vous voulez, par exemple un courtier français pour le PEA et un autre pour le trading. En revanche, chaque personne ne peut détenir qu'un seul PEA.` },
      { q: 'Comment vérifier qu\'un broker est autorisé en France ?', a: `Recherchez-le dans le registre REGAFI de la Banque de France ou sur le site de l'AMF, et vérifiez qu'il ne figure pas sur la liste noire de l'AMF.` },
    ],
  },
  {
    key: 'pea', path: '/courtiers-pea', tab: 'PEA',
    title: `Comparatif PEA ${YEAR} : les courtiers et leurs frais | VideoBourse`,
    description: `Quel courtier pour ouvrir un PEA ? Coût d'un ordre à Paris, droits de garde, IFU et plateformes des courtiers qui proposent un PEA en France.`,
    h1: `Comparatif PEA ${YEAR} : quel courtier choisir ?`,
    lead: `Les courtiers qui proposent un PEA, classés et comparés sur le coût des ordres, les outils et la fiscalité. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Bien choisir le courtier de son PEA', p: [
        `Le PEA permet d'investir en actions européennes et en ETF éligibles, avec une exonération d'impôt sur les gains après cinq ans (les prélèvements sociaux restent dus). Les versements sont plafonnés à 150 000 €. Un PEA se garde longtemps : préférez un courtier dont les frais restent bas à la taille d'ordre que vous passez vraiment.`,
        `Les frais du PEA sont plafonnés par la loi : 0,5 % du montant de l'ordre au maximum en ligne, et 10 € pour l'ouverture. Vous pouvez transférer votre PEA d'un établissement à un autre sans perdre son ancienneté.`,
      ] },
    ],
    faq: [
      { q: 'Peut-on transférer son PEA chez un autre courtier ?', a: `Oui, sans perdre l'antériorité fiscale. Le transfert prend souvent plusieurs semaines, et des courtiers en remboursent les frais.` },
      { q: 'Peut-on trader des options ou des CFD dans un PEA ?', a: `Non. Le PEA est réservé aux actions européennes et aux fonds éligibles. Pour les produits dérivés, il faut un compte-titres ou un compte dédié.` },
    ],
  },
  {
    key: 'cto', path: '/comptes-titres', tab: 'Compte-titres',
    title: `Comparatif compte-titres (CTO) ${YEAR} : frais des courtiers | VideoBourse`,
    description: `Comparatif des comptes-titres ordinaires : commissions Paris et États-Unis, frais de change, produits accessibles, IFU. Trouvez le CTO adapté à vos ordres.`,
    h1: `Comparatif des comptes-titres (CTO) ${YEAR}`,
    lead: `Actions du monde entier, ETF, obligations, produits dérivés : les courtiers qui proposent un compte-titres ordinaire. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Compte-titres : les frais à regarder', p: [
        `Le compte-titres n'a ni plafond ni restriction géographique. Sur les actions américaines, additionnez la commission et les frais de change, à l'achat comme à la vente. Vérifiez aussi les droits de garde et les frais d'inactivité.`,
        `Les gains sont soumis par défaut au prélèvement forfaitaire unique. Avec un courtier français, l'impôt est prélevé et l'IFU fourni. Avec un compte à l'étranger, c'est à vous de déclarer vos opérations et l'existence du compte.`,
      ] },
    ],
    faq: [
      { q: 'PEA ou compte-titres ?', a: `Le PEA d'abord pour les actions européennes et les ETF éligibles, grâce à sa fiscalité. Le compte-titres pour tout le reste : actions américaines, options, futures ou obligations. Les deux se complètent.` },
    ],
  },
  {
    key: 'cfd', path: '/brokers-cfd-forex', tab: 'CFD et forex',
    title: `Comparatif brokers CFD et forex ${YEAR} : spreads et frais | VideoBourse`,
    description: `Comparatif des brokers CFD et forex : spreads EUR/USD et indices, frais de nuit, dépôt minimum, MetaTrader, TradingView, ProRealTime et compte démo.`,
    h1: `Comparatif des brokers CFD et forex ${YEAR}`,
    lead: `Spreads, frais de nuit, plateformes et régulation des brokers pour trader les indices, les devises et les matières premières. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Comparer les frais d\'un broker CFD', p: [
        `Le spread affiché ne dit pas tout. Certains comptes ont un spread presque nul mais ajoutent une commission par lot ; d'autres n'ont que le spread. Si vous gardez vos positions plusieurs jours, les frais de nuit deviennent le premier poste de coût.`,
        `Regardez aussi la plateforme (MetaTrader pour le trading automatique, TradingView ou ProRealTime pour l'analyse), et l'entité qui tient votre compte : elle doit être agréée dans l'Union européenne, avec un effet de levier plafonné et une protection contre le solde négatif.`,
        `Les CFD sont des produits complexes : la majorité des particuliers y perdent de l'argent. Testez d'abord sur un compte démo.`,
      ] },
    ],
    faq: [
      { q: 'Quel effet de levier maximal pour un particulier ?', a: `Dans l'Union européenne : 30 sur les principales paires de devises, 20 sur les grands indices et l'or, 10 sur les autres matières premières, 5 sur les actions et 2 sur les cryptomonnaies.` },
      { q: 'Peut-on perdre plus que son dépôt avec les CFD ?', a: `Chez un broker agréé dans l'Union européenne, un particulier bénéficie d'une protection contre le solde négatif : il ne peut pas perdre plus que l'argent présent sur son compte.` },
    ],
  },
  {
    key: 'derives', path: '/brokers-options-futures', tab: 'Options et futures',
    title: `Comparatif brokers options et futures ${YEAR} | VideoBourse`,
    description: `Quel broker pour trader les options et les futures depuis la France ? Marchés, plateformes, dépôt minimum et frais des courtiers qui les proposent.`,
    h1: `Comparatif des brokers pour options et futures ${YEAR}`,
    lead: `Les courtiers qui donnent accès aux marchés organisés de dérivés, comme Euronext, Eurex ou le CME. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Trader les options et les futures : les critères', p: [
        `Les futures et les options se négocient sur des marchés organisés, avec un carnet d'ordres public. Comparez la commission par contrat, le coût des flux de données en temps réel, les marges demandées et la plateforme (carnet d'ordres, chaîne d'options, stratégies).`,
        `Les contrats micro, disponibles sur les grands indices américains, permettent de commencer avec une taille réduite. La perte peut dépasser la mise de départ sur les futures et sur les ventes d'options.`,
      ] },
    ],
    faq: [
      { q: 'Futures ou CFD ?', a: `Les futures ont une cotation centralisée et pas de frais de nuit, mais des contrats de taille fixe. Les CFD acceptent de plus petites tailles, avec un spread et des frais de nuit fixés par le broker.` },
    ],
  },
  {
    key: 'crypto', path: '/plateformes-crypto', tab: 'Crypto',
    title: `Comparatif plateformes crypto ${YEAR} : frais et avis | VideoBourse`,
    description: `Comparatif des plateformes d'échange crypto accessibles en France : frais maker et taker, dépôt minimum, retraits et avis des utilisateurs.`,
    h1: `Comparatif des plateformes crypto ${YEAR}`,
    lead: `Frais d'achat, retraits et facilité d'usage des plateformes pour acheter des cryptomonnaies depuis la France. Certains liens sont des liens partenaires.`,
    sections: [{ h2: 'Choisir sa plateforme crypto', p: [`Vérifiez que la plateforme est autorisée en France (statut de prestataire de services sur crypto-actifs, sur le site de l'AMF). Comparez ensuite les frais réels d'un achat : l'achat instantané coûte souvent bien plus cher que le carnet d'ordres.`] }],
    faq: [],
  },
  {
    key: 'neobanque', path: '/neobanques', tab: 'Néobanques',
    title: `Comparatif néobanques et banques en ligne ${YEAR} | VideoBourse`,
    description: `Comparatif des néobanques et banques en ligne : abonnement, carte, paiements à l'étranger, retraits et services d'investissement.`,
    h1: `Comparatif des néobanques et banques en ligne ${YEAR}`,
    lead: `Abonnement, carte, frais à l'étranger et services proposés. Certains liens sont des liens partenaires.`,
    sections: [], faq: [],
  },
  {
    key: 'bank', path: '/banques', tab: 'Banques',
    title: `Comparatif des banques pour investir en bourse ${YEAR} | VideoBourse`,
    description: `Frais de bourse et de tenue de compte des banques de réseau françaises, comparés à ceux des courtiers en ligne.`,
    h1: `Comparatif des banques ${YEAR}`,
    lead: `Les banques de réseau et leurs frais. Pour investir en bourse, un courtier en ligne revient le plus souvent bien moins cher.`,
    sections: [], faq: [],
  },
  {
    key: 'insurance', path: '/assurance-vie', tab: 'Assurance-vie',
    title: `Comparatif assurance-vie en ligne ${YEAR} : frais des contrats | VideoBourse`,
    description: `Comparatif des contrats d'assurance-vie en ligne : frais d'entrée, frais de gestion, arbitrages et supports disponibles.`,
    h1: `Comparatif des assurances-vie en ligne ${YEAR}`,
    lead: `Frais d'entrée, de gestion et d'arbitrage des contrats accessibles en ligne. Certains liens sont des liens partenaires.`,
    sections: [], faq: [],
  },
];

export const TRADE_PAGE = GROUP_PAGES[0];
export const groupByPath = (slug: string) => GROUP_PAGES.find((g) => g.path === `/${slug}`);
export const groupByKey = (k: string) => GROUP_PAGES.find((g) => g.key === k);

/** Anciennes adresses ?category=… vers la rubrique correspondante. */
export const OLD_CATEGORY: Record<string, string> = {
  cfd: '/brokers-cfd-forex', crypto: '/plateformes-crypto', neobanque: '/neobanques',
  bank: '/banques', insurance: '/assurance-vie',
};

/** Sélection éditoriale affichée au-dessus de la liste principale. */
export const TOP_PICKS: { slug: string; profile: string; why: string }[] = [
  { slug: 'interactive-brokers', profile: 'Trader sur tous les marchés', why: 'Actions, options, futures et forex, avec ProRealTime.' },
  { slug: 'bourse-direct', profile: 'Investir avec un PEA', why: 'Courtier français, ordres dès 0,99 € et IFU fourni.' },
  { slug: 'xtb', profile: 'Actions et ETF sans commission', why: '0 € de commission jusqu’à 100 000 € par mois, PEA disponible.' },
  { slug: 'avatrade', profile: 'CFD, forex et options sur devises', why: 'MetaTrader, AvaOptions et compte démo gratuit.' },
  { slug: 'pepperstone', profile: 'Trader les CFD et le forex', why: 'Spreads serrés, MetaTrader et TradingView.' },
];
