import { GoDirect } from '@/components/layout/go-direct';
import { getGoLinks } from '@/lib/go-links';
import Providers from '@/components/layout/providers';
import { Toaster } from '@/components/ui/sonner';
import { DEFAULT_THEME, THEMES } from '@/components/themes/theme.config';
import ThemeProvider from '@/components/themes/theme-provider';
import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import NextTopLoader from 'nextjs-toploader';
import Script from 'next/script';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { CHUNK_HEAL } from '@/lib/chunk-heal';
import '../styles/globals.css';

const THEME_COLOR = '#00172d';

export const metadata: Metadata = {
  title: 'Comparateur Brokers & Courtiers Bourse 2026 | Meilleur Broker France - VideoBourse',
  description: 'Comparez les meilleurs brokers, courtiers bourse et néobanques en France. Frais, commissions, avis et scores indépendants sur 40+ intermédiaires. Mis à jour 2026.',
  icons: {
    icon: [
      { url: 'https://videobourse.fr/wp-content/uploads/2024/01/cropped-VideoBourse-2024-2-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://videobourse.fr/wp-content/uploads/2024/01/cropped-VideoBourse-2024-2-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: 'https://videobourse.fr/wp-content/uploads/2024/01/cropped-VideoBourse-2024-2-180x180.png',
  },
  openGraph: {
    type: 'website',
    title: 'Comparateur Brokers & Courtiers Bourse 2026 | Meilleur Broker France - VideoBourse',
    description: 'Comparez les meilleurs brokers, courtiers bourse et néobanques en France. Frais, commissions, avis et scores indépendants sur 40+ intermédiaires. Mis à jour 2026.',
    images: [{ url: 'https://framerusercontent.com/images/cB9wgyzc0EYXTdSFxeCpMyXx7zg.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Comparateur Brokers & Courtiers Bourse 2026 | Meilleur Broker France - VideoBourse',
    description: 'Comparez les meilleurs brokers, courtiers bourse et néobanques en France. Frais, commissions, avis et scores indépendants sur 40+ intermédiaires. Mis à jour 2026.',
    images: ['https://framerusercontent.com/images/cB9wgyzc0EYXTdSFxeCpMyXx7zg.png'],
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const goLinks = await getGoLinks();
  const cookieStore = await cookies();
  const activeThemeValue = cookieStore.get('active_theme')?.value;
  const isValidTheme = THEMES.some((t) => t.value === activeThemeValue);
  const themeToApply = isValidTheme ? activeThemeValue! : DEFAULT_THEME;
  return (
    <html lang='fr' suppressHydrationWarning data-theme={themeToApply}>
      <body
        className='bg-background overflow-x-hidden overscroll-none font-sans antialiased'
      >
        <script dangerouslySetInnerHTML={{ __html: CHUNK_HEAL }} />
        <NextTopLoader color='var(--primary)' showSpinner={false} />
        <NuqsAdapter>
          <ThemeProvider
            attribute='class'
            defaultTheme='light'
            forcedTheme='light'
            disableTransitionOnChange
            enableColorScheme
          >
            <Providers activeThemeValue={themeToApply}>
              <Toaster />
              {children}
              <GoDirect links={goLinks} />
            </Providers>
          </ThemeProvider>
        </NuqsAdapter>
        {/* Umami Analytics — RGPD, sans cookie */}
        <Script
          async
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || ''}
        />
      </body>
    </html>
  );
}
