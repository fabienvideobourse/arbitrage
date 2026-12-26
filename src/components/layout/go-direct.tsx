'use client';

import { useEffect } from 'react';
import { withLabel } from '@/lib/affiliate-label';
import type { GoMap } from '@/lib/go-links';

/**
 * Ouvre les liens /go/<courtier> directement chez le courtier, sans attendre notre redirection.
 * Le clic est compté en arrière-plan (sendBeacon). Sans JavaScript, /go fonctionne toujours.
 */
export function GoDirect({ links }: { links: GoMap }) {
  useEffect(() => {
    const seen = new Set<string>();

    const resolve = (target: EventTarget | null) => {
      const a = (target as Element | null)?.closest?.('a');
      if (!a) return null;
      const go = a.dataset.go ?? a.getAttribute('href') ?? '';
      const m = go.match(/^\/comparatif\/go\/([a-z0-9-]+)(\/demo)?(?:\?src=([^&]*))?$/);
      const hit = m && links[m[1]];
      const url = hit && (m[2] ? hit[2] : hit[1]);
      if (!m || !hit || !url) return null;
      const raw = m[3] ? decodeURIComponent(m[3]) : '';
      const source = m[2] ? (raw.startsWith('demo') ? raw : `demo-${raw || 'direct'}`) : raw || 'direct';
      return { a, go, slug: m[1], source, url: withLabel(m[1], url, source) };
    };

    // Au survol : ouvre la connexion vers le site du courtier à l'avance
    const warm = (e: Event) => {
      const r = resolve(e.target);
      if (!r) return;
      const { origin } = new URL(r.url);
      if (seen.has(origin)) return;
      seen.add(origin);
      const l = document.createElement('link');
      l.rel = 'preconnect';
      l.href = origin;
      document.head.appendChild(l);
    };

    const swap = (e: Event) => {
      const r = resolve(e.target);
      if (!r) return null;
      r.a.dataset.go = r.go;
      r.a.href = r.url;
      return r;
    };

    const count = (e: MouseEvent) => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const r = swap(e);
      if (!r) return;
      try {
        navigator.sendBeacon('/comparatif/api/track-click', JSON.stringify({ slug: r.slug, source: r.source }));
      } catch { /* le suivi ne doit jamais gêner la navigation */ }
    };

    document.addEventListener('pointerover', warm, { passive: true });
    document.addEventListener('pointerdown', swap, true);
    document.addEventListener('click', count, true);
    document.addEventListener('auxclick', count, true);
    return () => {
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('pointerdown', swap, true);
      document.removeEventListener('click', count, true);
      document.removeEventListener('auxclick', count, true);
    };
  }, [links]);
  return null;
}
