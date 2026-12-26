// Ajoute l'emplacement du clic au lien affilié, pour le retrouver dans les rapports du partenaire.
// AvaTrade : champ « Tag2 » du rapport clients AvaPartner (le tag affilié n'est pas touché).
const LABEL_PARAM: Record<string, string> = { avatrade: 'tag2' };

export function withLabel(slug: string, url: string, source: string): string {
  const param = LABEL_PARAM[slug];
  if (!param) return url;
  try {
    const u = new URL(url);
    const label = source.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
    if (label) u.searchParams.set(param, label);
    return u.toString();
  } catch {
    return url;
  }
}
