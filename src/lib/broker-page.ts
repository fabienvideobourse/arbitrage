// Une seule page de référence par courtier : quand une page « Avis » existe sur
// videobourse.fr (WordPress), elle remplace la fiche du comparatif.
// Utilisé par next.config.ts (redirections 301), le sitemap et tous les liens.
export const AVIS_PAGES: Record<string, string> = {
  'avatrade':            'https://videobourse.fr/avis-avatrade/',
  'bourse-direct':       'https://videobourse.fr/avis-bourse-direct/',
  'saxo-banque':         'https://videobourse.fr/avis-saxo-banque/',
  'interactive-brokers': 'https://videobourse.fr/avis-interactive-brokers/',
  'xtb':                 'https://videobourse.fr/avis-xtb/',
  'pepperstone':         'https://videobourse.fr/avis-pepperstone/',
  'darwinex':            'https://videobourse.fr/avis-darwinex/',
  'etoro':               'https://videobourse.fr/avis-etoro/',
};

/** Adresse complète de la page d'un courtier (à utiliser dans un <a>, pas un <Link>). */
export function brokerPageUrl(slug: string): string {
  return AVIS_PAGES[slug] ?? `/comparatif/dashboard/courtiers/${slug}`;
}
