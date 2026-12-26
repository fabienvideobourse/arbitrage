// Robots : leurs visites sur les liens courtiers ne sont pas des clics.
// Sans en-tête User-Agent, il ne s'agit pas d'un navigateur.
const BOT =
  /(?<!cu)bot\b|crawl|spider|slurp|headless|lighthouse|preview|scrap|fetch|monitor|python|curl|wget|java\/|okhttp|axios|\bnode|go-http|httpclient|libwww|facebookexternalhit|meta-external|impact\.com|chatgpt|gptbot|claude|perplexity|bytespider|ahrefs|semrush|vercel/i;

export const isBot = (ua: string | null | undefined): boolean => !ua || BOT.test(ua);

// Liens /go ouverts directement : un vrai navigateur annonce une navigation
// (Sec-Fetch-Mode), ce que ne font pas les robots déguisés en Chrome ou Safari.
export const isRealVisit = (h: Headers): boolean =>
  !isBot(h.get('user-agent')) &&
  h.get('sec-fetch-mode') === 'navigate' &&
  !/prefetch|prerender/.test(`${h.get('purpose') ?? ''} ${h.get('sec-purpose') ?? ''}`);
