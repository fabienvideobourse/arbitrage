import type { NextConfig } from 'next';
import { AVIS_PAGES } from './src/lib/broker-page';

const nextConfig: NextConfig = {
  // ── BasePath : l'app est servie sous videobourse.fr/comparatif via Cloudflare Worker
  basePath: '/comparatif',

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'logo.clearbit.com' },
      { protocol: 'https', hostname: 'www.google.com' },
      { protocol: 'https', hostname: 'api.faviconkit.com' },
    ]
  },

  transpilePackages: ['geist'],

  // ── Désindexer l'ancien sous-domaine Vercel pour éviter le contenu dupliqué.
  // Cloudflare Worker supprimera ce header avant de renvoyer la réponse
  // depuis videobourse.fr/comparatif — seul ce dernier sera indexé par Google.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },

  async rewrites() {
    return [
      {
        // LP = page tous les acteurs (plus de landing Framer)
        source: '/',
        destination: '/brokers',
      },
    ];
  },

  async redirects() {
    return [
      {
        // Ancienne URL → nouvelle URL filtrée Futures
        source: '/comparatif-brokers-futures',
        destination: '/brokers-options-futures',
        permanent: true,
      },
      // Fiches remplacées par la page « Avis » du site : une seule page par courtier
      ...Object.entries(AVIS_PAGES).flatMap(([slug, destination]) =>
        [`/dashboard/courtiers/${slug}`, `/avis/${slug}`].map((source) => ({ source, destination, statusCode: 301 as const })),
      ),
      // Anciens comparatifs WordPress : le Worker Cloudflare envoie ici tout /comparatif*
      ...([
        ['/comparatif-courtiers-bourse', '/brokers'],
        ['/comparatif-banques', '/banques'],
        ['/comparatif-exchanges-brokers-en-crypto-monnaies', '/plateformes-crypto'],
      ] as const).map(([source, to]) => ({
        source, destination: `https://videobourse.fr/comparatif${to}`, basePath: false as const, statusCode: 301 as const,
      })),
      // Anciennes adresses (avant le 26/12/2026)
      { source: '/dashboard/courtiers/:slug', destination: '/avis/:slug', statusCode: 301 as const },
      { source: '/dashboard/courtiers', destination: '/brokers', statusCode: 301 as const },
      { source: '/dashboard/comparer', destination: '/simulateur-frais', statusCode: 301 as const },
      { source: '/dashboard/comparer/resultats', destination: '/simulateur-frais/resultats', statusCode: 301 as const },
    ];
  },
};

export default nextConfig;