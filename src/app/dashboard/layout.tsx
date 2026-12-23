import KBar from '@/components/kbar';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { CompareTabs } from '@/components/layout/compare-tabs';
import { ChatbotWidgetWrapper } from '@/components/layout/ChatbotWidgetWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Comparatif VideoBourse',
  description: 'Comparez courtiers, néobanques, brokers CFD et plateformes crypto en France. Frais, scores et avis sur 40+ intermédiaires.',
  // Pas de noindex global — chaque page définit ses propres robots
};

// Le comparatif est une rubrique de videobourse.fr : même en-tête, même pied de page.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <KBar>
      <div className='vbs-page'>
        <SiteHeader />
        <main className='vbs-in vbs-main'>
          <CompareTabs />
          {children}
        </main>
        <SiteFooter />
        <ChatbotWidgetWrapper />
      </div>
    </KBar>
  );
}
