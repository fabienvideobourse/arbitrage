/** Offre de bienvenue en cours, saisie dans la colonne `offer` (jsonb) de la table brokers. */
export type Offer = {
  title: string;
  code?: string;
  /** Conditions essentielles, en une ou deux phrases. */
  terms: string;
  /** Dernier jour de validité (AAAA-MM-JJ). Sans date : offre permanente. */
  end?: string;
  /** 'av' : offre propre à l'assurance-vie. */
  product?: 'av';
};

const parisDay = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });

/** Une offre expirée disparaît d'elle-même. */
export function currentOffer(o: Offer | null | undefined): Offer | null {
  if (!o?.title || !o.terms) return null;
  return o.end && o.end < parisDay() ? null : o;
}

export function offerEnd(o: Offer): string {
  if (!o.end) return '';
  return new Date(`${o.end}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
