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
  links?: { t: string; u: string }[];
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
    description: `Comparatif des néobanques et banques en ligne : prix réel de la carte, paiements et retraits à l'étranger, comptes pro. BoursoBank, Fortuneo, Revolut, N26…`,
    h1: `Comparatif des néobanques et banques en ligne ${YEAR}`,
    lead: `Abonnement, carte, frais à l'étranger et services proposés. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Quelle offre choisir selon votre usage ?', p: [
        `Pour un compte principal gratuit, regardez BoursoBank, Fortuneo et Hello bank! : la carte est gratuite si vous l'utilisez au moins une fois par mois. Pour voyager, Fortuneo ne facture ni les paiements ni les retraits hors zone euro, même avec sa carte gratuite. Pour gérer plusieurs devises, comparez Revolut et Wise.`,
        `Pour une activité professionnelle, Shine propose une formule gratuite limitée à quelques virements, puis des offres à partir de 9 € HT par mois. Qonto démarre au même prix, avec un paiement annuel.`,
      ] },
      { h2: 'Banque en ligne ou néobanque : quelle différence ?', p: [
        `Une banque en ligne, comme BoursoBank ou Fortuneo, propose tous les services d'une banque : livrets, crédit, PEA et assurance-vie. Une néobanque se concentre sur le compte, la carte et l'application, avec une ouverture en quelques minutes.`,
        `Vérifiez aussi le statut. Dans une banque de l'Union européenne, vos dépôts sont garantis jusqu'à 100 000 €. Chez un établissement de paiement, il n'y a pas cette garantie : votre argent est placé à part, sur des comptes séparés de ceux de l'entreprise.`,
      ] },
      { h2: 'Les frais à regarder', p: [
        `« Gratuit » veut souvent dire « gratuit à condition d'utiliser la carte ». Regardez aussi les retraits hors zone euro, le change le week-end, la livraison de la carte et les frais d'incident. Les tarifs du tableau concernent l'offre de base, relevée en décembre 2026.`,
        `Pour investir, une néobanque suffit rarement : le choix de titres y est souvent limité et le PEA absent. Un courtier spécialisé est en général mieux adapté.`,
      ] },
    ],
    faq: [
      { q: 'Quelle banque en ligne est vraiment gratuite ?', a: `BoursoBank, Fortuneo, Hello bank! et BforBank ont une offre gratuite si vous utilisez la carte au moins une fois par mois. N26 et Revolut n'imposent pas d'utilisation, mais la livraison de la carte physique est payante.` },
      { q: 'Quelle carte choisir pour voyager hors zone euro ?', a: `Fortuneo ne facture ni les paiements ni les retraits. BoursoBank et N26 offrent les paiements, mais limitent ou facturent les retraits. Revolut est gratuit jusqu'à un plafond mensuel.` },
      { q: 'Faut-il déclarer une néobanque aux impôts ?', a: `Oui si le compte est tenu à l'étranger : il se déclare chaque année avec le formulaire 3916. Un IBAN qui commence par FR ne suffit pas toujours à le savoir : vérifiez dans vos conditions quelle entité tient le compte.` },
      { q: 'Peut-on ouvrir un PEA dans une néobanque ?', a: `Chez BoursoBank, Fortuneo, Hello bank! et BforBank, oui. Revolut et N26 n'en proposent pas.` },
    ],
    links: [{ t: 'livrets et comptes à terme', u: 'https://videobourse.fr/livrets-comptes-a-terme/' }, { t: "transfert d'argent à l'étranger", u: 'https://videobourse.fr/transfert-argent-etranger/' }, { t: 'comparatif PEA', u: '/comparatif/courtiers-pea' }, { t: 'comparatif assurance-vie', u: '/comparatif/assurance-vie' }, { t: 'combien investir en bourse', u: 'https://videobourse.fr/combien-investir-bourse/' }],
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
    title: `Comparatif assurance-vie ${YEAR} : frais et rendements | VideoBourse`,
    description: `Comparatif de 10 assurances-vie : frais d'entrée, frais de gestion, rendement du fonds en euros, versement minimum, PER et fiscalité.`,
    h1: `Comparatif des assurances-vie ${YEAR}`,
    lead: `Frais d'entrée, frais de gestion et rendement du fonds en euros : les contrats en ligne face à ceux des banques. Certains liens sont des liens partenaires.`,
    sections: [
      { h2: 'Comment choisir son assurance-vie ?', p: [
        `Commencez par les frais d'entrée. Sur 10 000 € versés, 3 % représentent 300 € perdus dès le premier jour. Tous les contrats en ligne de cette page sont à 0 %, alors que les banques de réseau en facturent encore souvent. Ces frais se négocient.`,
        `Regardez ensuite les frais de gestion annuels, prélevés chaque année sur les unités de compte : de 0,50 % à 0,85 % en gestion libre dans notre sélection. S'y ajoutent les frais propres à chaque fonds. Un ETF coûte souvent 0,1 à 0,5 % par an, contre 1,5 à 2 % pour un fonds classique.`,
        `Enfin, vérifiez le choix de supports et le mode de gestion. En gestion libre, vous choisissez vos placements. En gestion pilotée, un professionnel s'en charge, avec des frais plus élevés. Pour Yomoni (*), le taux de 1,6 % est un maximum tout compris, frais des ETF inclus : il ne se compare pas directement aux autres.`,
      ] },
      { h2: 'Fonds en euros ou unités de compte ?', p: [
        `Le fonds en euros est garanti par l'assureur, en général avant frais de gestion. Son rendement est connu une fois l'année terminée. Les unités de compte sont des fonds, des ETF, des SCPI ou des actions : elles peuvent rapporter plus, mais aussi baisser.`,
        `Méfiez-vous des taux « boostés » : ils demandent presque toujours de placer 30 % ou plus en unités de compte, et ne durent qu'un an ou deux.`,
      ] },
      { h2: 'Quelle fiscalité ?', p: [
        `Vous n'êtes imposé que si vous retirez de l'argent, et seulement sur la part des gains. Avant 8 ans, les gains sont taxés à 30 % : 12,8 % d'impôt et 17,2 % de prélèvements sociaux. Après 8 ans, un abattement annuel de 4 600 € s'applique sur les gains (9 200 € pour un couple). L'assurance-vie sert aussi à transmettre : jusqu'à 152 500 € par bénéficiaire sans droits, pour les versements faits avant 70 ans.`,
        `Ouvrez tôt un contrat, même avec un petit versement : c'est la date d'ouverture qui compte pour les 8 ans.`,
      ] },
      { h2: 'Assurance-vie ou PER ?', p: [
        `Le PER prépare la retraite. Les versements peuvent être déduits de vos revenus, dans certaines limites, mais l'argent est bloqué jusqu'à la retraite, sauf cas particuliers comme l'achat de la résidence principale. À la sortie, les sommes déduites sont imposées.`,
        `Le PER est surtout intéressant si vous êtes imposé à 30 % ou plus. Sinon, l'assurance-vie est plus souple. La colonne PER du tableau indique les établissements qui en proposent un.`,
      ] },
      { h2: 'Comment lire ce comparatif ?', p: [
        `Nous présentons un contrat par établissement. La note sur 10 porte sur l'établissement dans son ensemble, et non sur le contrat : fiez-vous d'abord aux frais. Les frais d'entrée sont des maximums. Les rendements 2025 sont nets de frais de gestion, avant prélèvements sociaux, et ne préjugent pas des suivants. Un tiret signifie que nous n'avons pas trouvé de chiffre assez fiable. Données relevées en décembre 2026 : lisez les conditions du contrat avant de souscrire.`,
      ] },
    ],
    faq: [
      { q: "Quelle est l'assurance-vie la moins chère ?", a: `Dans notre sélection, Linxea Spirit 2 et eToro e-Vie ont les frais de gestion les plus bas en gestion libre : 0,50 % par an sur les unités de compte, sans frais d'entrée ni d'arbitrage.` },
      { q: "Peut-on transférer son assurance-vie dans une autre banque ?", a: `Pas directement, sauf vers un autre contrat du même assureur, en gardant l'ancienneté. Sinon, il faut faire un retrait et ouvrir un nouveau contrat, dont le délai de 8 ans repart de zéro.` },
      { q: "L'argent d'une assurance-vie est-il bloqué ?", a: `Non. Vous pouvez retirer tout ou partie de votre argent à tout moment. Seule la fiscalité devient plus avantageuse après 8 ans.` },
      { q: 'Assurance-vie ou PEA ?', a: `Le PEA convient mieux pour investir en actions, avec moins de frais. L'assurance-vie offre un fonds en euros garanti, pas de plafond et des avantages pour la transmission. Beaucoup d'épargnants ont les deux.` },
      { q: "Mon argent est-il protégé si l'assureur fait faillite ?", a: `Le fonds de garantie des assurances de personnes couvre jusqu'à 70 000 € par personne et par assureur. Au-delà, il peut être prudent de répartir son épargne entre plusieurs assureurs.` },
    ],
    links: [{ t: 'livrets et comptes à terme', u: 'https://videobourse.fr/livrets-comptes-a-terme/' }, { t: 'comprendre les ETF', u: 'https://videobourse.fr/etf-bourse-definition/' }, { t: "l'investissement programmé", u: 'https://videobourse.fr/investissement-programme-dca/' }, { t: 'PEA ou compte-titres', u: 'https://videobourse.fr/pea-ou-compte-titres/' }, { t: 'comparatif PEA', u: '/comparatif/courtiers-pea' }],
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
