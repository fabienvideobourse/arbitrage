import type { Broker } from '@/lib/brokers';
import type { GroupKey } from '@/lib/broker-groups';

// Données propres aux rubriques Assurance-vie et Néobanques, relevées en décembre 2026
// (sites des établissements, documents des assureurs et presse spécialisée).
// Elles restent dans le code : l'administration réécrit le champ « fees » de la base.

export type LifeContract = {
  contrat: string; assureur: string;
  /** Frais maximum sur versement, en %. */
  entree: number;
  /** Frais de gestion annuels des unités de compte, en %. null = non trouvé. */
  uc: number | null;
  ucNote?: string;
  /** Rendement 2025 du fonds en euros, net de frais de gestion, avant prélèvements. */
  euros: number | null;
  min: number | null;
  gestion: string;
  plus: string[]; moins: string[];
};

export const LIFE: Record<string, LifeContract> = {
  linxea: { contrat: 'Linxea Spirit 2', assureur: 'Spirica', entree: 0, uc: 0.5, euros: 3.08, min: 500, gestion: 'Libre ou pilotée',
    plus: ['Frais de gestion parmi les plus bas : 0,50 % par an', 'Plus de 1 000 supports, dont des ETF et des SCPI', "Aucuns frais d'entrée ni d'arbitrage"],
    moins: ['Le grand choix de supports demande un peu de méthode'] },
  etoro: { contrat: 'e-Vie', assureur: 'Generali', entree: 0, uc: 0.5, euros: null, min: 300, gestion: 'Libre ou pilotée',
    plus: ["0,50 % par an, sans frais d'entrée ni d'arbitrage", 'ETF, fonds et actions en direct', 'Ouverture dès 300 €'],
    moins: ['Contrat récent, lancé en 2025', 'Gestion pilotée : 0,50 % de frais en plus'] },
  'bourse-direct': { contrat: 'Bourse Direct Vie', assureur: 'Apicil', entree: 0, uc: 0.65, euros: 2.5, min: 500, gestion: 'Libre ou sous mandat',
    plus: ["Aucuns frais d'entrée ni d'arbitrage à la demande", 'Plus de 300 supports, dont des ETF', 'Un seul courtier pour le PEA, le compte-titres et l’assurance-vie'],
    moins: ['Gestion sous mandat : 1,35 % par an', 'Versements complémentaires de 500 € minimum (50 € par mois en programmé)'] },
  fortuneo: { contrat: 'Fortuneo Vie', assureur: 'Suravenir', entree: 0, uc: 0.75, euros: null, min: 100, gestion: 'Libre ou pilotée',
    plus: ["Ouverture dès 100 €, sans frais d'entrée", 'Deux fonds en euros', 'Banque, bourse et assurance-vie au même endroit'],
    moins: ['0,75 % de frais de gestion, au-dessus des contrats les moins chers'] },
  boursobank: { contrat: 'BoursoVie', assureur: 'Generali', entree: 0, uc: 0.75, euros: 3, min: 300, gestion: 'Libre ou pilotée',
    plus: ['Fonds Euro Exclusif : 3 % en 2025, sans unités de compte imposées', 'Gestion pilotée sans surcoût', "Aucuns frais d'entrée ni d'arbitrage"],
    moins: ['Réservé aux clients BoursoBank', '0,75 % de frais de gestion par an'] },
  yomoni: { contrat: 'Yomoni Vie', assureur: 'Suravenir', entree: 0, uc: 1.6, ucNote: 'tout compris', euros: null, min: 1000, gestion: 'Pilotée',
    plus: ['Gestion pilotée en ETF, sans rien avoir à choisir', '1,6 % par an au maximum, frais des ETF inclus', "Aucuns frais d'entrée"],
    moins: ['Plus cher qu’une gestion libre en ETF', 'Premier versement de 1 000 €'] },
  'credit-agricole': { contrat: 'Oriance', assureur: 'Predica', entree: 1, uc: 0.8, euros: null, min: 300, gestion: 'Libre ou déléguée',
    plus: ["Frais d'entrée ramenés à 1 % maximum sur ce contrat", 'Un conseiller en agence'],
    moins: ['0,80 % de frais de gestion par an', 'Conditions à demander à votre caisse régionale'] },
  'credit-mutuel': { contrat: 'Plan Assurance Vie', assureur: 'ACM', entree: 1, uc: null, euros: 2.85, min: null, gestion: 'En agence',
    plus: ['Fonds en euros à 2,85 % en moyenne en 2025', 'Un conseiller en agence'],
    moins: ['1 % de frais sur chaque versement'] },
  'bnp-paribas': { contrat: 'Multiplacements 2', assureur: 'Cardif', entree: 2.75, uc: 0.85, euros: 2.75, min: 50, gestion: 'En agence ou en ligne',
    plus: ['Accessible dès 50 €', 'Un conseiller en agence'],
    moins: ["Jusqu'à 2,75 % de frais sur chaque versement", 'Des frais sur certains arbitrages'] },
  'caisse-d-epargne': { contrat: 'Millevie Essentielle 2', assureur: 'BPCE Vie', entree: 3, uc: 0.8, euros: 2.1, min: 500, gestion: 'Libre ou déléguée',
    plus: ['Accessible dès 100 € avec des versements programmés', 'Un conseiller en agence'],
    moins: ['3 % de frais sur chaque versement', '1 % pour revenir vers le fonds en euros'] },
};

export type DailyBank = { abo: string; condition: string; paiement: string; retrait: string; pour: string };

/** Offre de base de chaque établissement. « paiement » et « retrait » : hors zone euro. */
export const DAILY: Record<string, DailyBank> = {
  boursobank: { abo: 'Gratuit', condition: '1 paiement par mois, sinon 9 €', paiement: 'Gratuit', retrait: '1 par mois, puis 1,69 %', pour: 'Particuliers' },
  fortuneo: { abo: 'Gratuit', condition: '1 paiement par mois, sinon 3 €', paiement: 'Gratuit', retrait: 'Gratuit', pour: 'Particuliers' },
  'hello-bank': { abo: 'Gratuit', condition: '1 opération par mois, sinon 6 €', paiement: 'Gratuit', retrait: '1,5 % hors réseau BNP', pour: 'Particuliers' },
  bforbank: { abo: 'Gratuit', condition: '1 opération par mois, sinon 2 €', paiement: '1,95 %', retrait: '1,95 %', pour: 'Particuliers' },
  monabanq: { abo: '3,90 €/mois', condition: 'Aucune', paiement: 'Gratuit', retrait: '3 par an, puis 2 %', pour: 'Particuliers' },
  revolut: { abo: 'Gratuit', condition: 'Aucune', paiement: "Gratuit jusqu'à 1 000 €/mois", retrait: '200 €/mois, puis 2 %', pour: 'Particuliers' },
  n26: { abo: 'Gratuit', condition: 'Carte physique : 10 €', paiement: 'Gratuit', retrait: '1,70 %', pour: 'Particuliers' },
  bunq: { abo: 'Gratuit', condition: 'Carte virtuelle seulement', paiement: 'Dès 0,5 %', retrait: '2,99 € par retrait', pour: 'Particuliers' },
  lydia: { abo: 'Gratuit', condition: '1 opération tous les 2 mois, sinon 3 €', paiement: 'Gratuit', retrait: '250 €/mois, puis 2 %', pour: 'Particuliers' },
  'green-got': { abo: '6,90 €/mois', condition: 'Aucune', paiement: 'Gratuit', retrait: '2 € par retrait', pour: 'Particuliers' },
  helios: { abo: '6 €/mois', condition: 'Aucune', paiement: "Gratuit jusqu'à 2 000 €/mois", retrait: '1,50 € + 1 %', pour: 'Particuliers' },
  wise: { abo: 'Gratuit', condition: 'Aucune', paiement: 'Frais de conversion', retrait: '250 €/mois, puis 2,69 %', pour: 'Voyage et devises' },
  qonto: { abo: '9 € HT/mois', condition: '11 € HT sans engagement', paiement: '2 %', retrait: '2 € + 2 %', pour: 'Professionnels' },
  shine: { abo: 'Gratuit', condition: '3 virements par mois', paiement: '2 %', retrait: '—', pour: 'Professionnels' },
};

const p = (v: number) => `${v.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} %`;
export const lifeUc = (c?: LifeContract) => (c?.uc == null ? '—' : p(c.uc) + (c.ucNote ? '*' : ''));
export const lifeEntry = (c?: LifeContract) => (!c ? '—' : c.entree === 0 ? 'Gratuit' : p(c.entree));
export const lifeEuros = (c?: LifeContract) => (c?.euros == null ? '—' : p(c.euros));

export const lifeCost = (c?: LifeContract) => (c?.uc == null ? 99 : c.entree + 8 * c.uc);

export type GroupBroker = Broker & { card_facts?: string[][] };

/** Adapte la carte à la rubrique : le contrat d'assurance-vie ou le compte, et non les frais de bourse. */
export function forGroup(b: Broker, g: GroupKey): GroupBroker {
  if (g === 'insurance' && LIFE[b.slug]) {
    const c = LIFE[b.slug];
    // Une offre de courtage n'a rien à faire sur un contrat d'assurance-vie
    return { ...b, offer: b.offer?.product === 'av' ? b.offer : null, tagline: `${c.contrat}, assuré par ${c.assureur}`, pros: c.plus, cons: c.moins, deposit_minimum: (c.min ?? null) as unknown as number,
      card_facts: [["Frais d'entrée", c.entree === 0 ? 'Aucun' : `${p(c.entree)} max.`], ['Frais de gestion', c.uc == null ? '—' : `${p(c.uc)}/an`], c.euros != null ? ['Fonds en euros 2025', p(c.euros)] : ['Versement minimum', c.min ? `${c.min.toLocaleString('fr-FR')} €` : '—']] };
  }
  if (g === 'neobanque' && DAILY[b.slug]) {
    const d = DAILY[b.slug];
    return { ...b, offer: null, card_facts: [['Offre de base', d.abo], ['Paiement hors zone euro', d.paiement], ['Retrait hors zone euro', d.retrait]] };
  }
  return b;
}
