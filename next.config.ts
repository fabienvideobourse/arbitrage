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
        destination: '/dashboard/courtiers',
      },
    ];
  },

  async redirects() {
    return [
      {
        // Ancienne URL → nouvelle URL filtrée Futures
        source: '/comparatif-brokers-futures',
        destination: '/dashboard/courtiers?accountType=FUTURES+OPTIONS',
        permanent: true,
      },
      // Fiches remplacées par la page « Avis » du site : une seule page par courtier
      ...Object.entries(AVIS_PAGES).map(([slug, destination]) => ({
        source: `/dashboard/courtiers/${slug}`,
        destination,
        statusCode: 301 as const,
      })),
    ];
  },
};

export default nextConfig;