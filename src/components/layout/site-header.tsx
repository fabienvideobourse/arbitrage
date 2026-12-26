'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BANNER, SITE_LOGO, siteNav, type SiteNavItem } from '@/config/site-nav';
import { SocialLinks } from './social-links';

// En-tête identique à celui de videobourse.fr (menu + bannière).

// Même suivi des clics partenaires que sur le site WordPress
function track(e: React.MouseEvent<HTMLElement>) {
  const a = (e.target as HTMLElement).closest('a');
  if (!a || !/^https?:/.test(a.href) || /(^|\.)videobourse\.fr$/.test(new URL(a.href).hostname)) return;
  try {
    navigator.sendBeacon('/comparatif/api/track-click', JSON.stringify({
      url: a.href,
      label: (a.textContent || '').trim() || a.querySelector('img')?.alt || '',
      page: window.location.pathname,
      place: 'entete',
    }));
  } catch { /* le suivi ne doit jamais gêner la navigation */ }
}

const ext = (i: SiteNavItem) => (i.external ? { target: '_blank', rel: 'noopener sponsored' } : {});

function Dropdown({ items }: { items: SiteNavItem[] }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i.label} className={i.items ? 'has-sub' : undefined}>
          <a href={i.href} {...ext(i)}>{i.label}</a>
          {i.items && <Dropdown items={i.items} />}
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div onClickCapture={track} style={{ display: 'contents' }}>
      <header className='vbs-nav'>
        <nav className='vbs-in vbs-desktop' aria-label='Menu VideoBourse'>
          <ul>
            {siteNav.map((i, n) => (
              <li key={i.label} className={i.items ? 'has-sub' : undefined}>
                <a href={i.href} {...ext(i)}
                  className={i.label.startsWith('Comparatif') ? 'is-current' : undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {n === 0 && <img src={SITE_LOGO} alt='' width={20} height={20} />}
                  {i.label}
                </a>
                {i.items && <Dropdown items={i.items} />}
              </li>
            ))}
          </ul>
          <SocialLinks className='vbs-nav-social' size={18} />
        </nav>
        <div className='vbs-mobile'>
          <a href='https://videobourse.fr/' aria-label="VideoBourse, page d'accueil">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE_LOGO} alt='VideoBourse' width={34} height={34} />
          </a>
          <SocialLinks className='vbs-nav-social' size={20} max={5} />
          <button type='button' aria-expanded={open} aria-label='Menu' onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          {open && (
            <nav aria-label='Menu VideoBourse'>
              {siteNav.map((i) => i.items ? (
                <details key={i.label}>
                  <summary>{i.label}</summary>
                  {i.items[0].href !== i.href && <a href={i.href} {...ext(i)}>{i.label} : accueil</a>}
                  {i.items.flatMap((s) => [s, ...(s.items ?? [])]).map((s) => (
                    <a key={i.label + s.label + s.href} href={s.href} {...ext(s)}>{s.label}</a>
                  ))}
                </details>
              ) : (
                <a key={i.label} href={i.href} {...ext(i)}>{i.label}</a>
              ))}
            </nav>
          )}
        </div>
      </header>
      <div className='vbs-in vbs-banner'>
        <a href={BANNER.href} target='_blank' rel='noopener sponsored'>
          <span className='vbs-prt-logo'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BANNER.logo} alt='ProRealTime' width={489} height={106} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BANNER.logo} alt='' aria-hidden width={489} height={106} />
          </span>
          <span className='vbs-prt-txt'>
            <span className='vbs-prt-main'>
              Outils de trading et d&apos;analyse <b>pour tous les traders</b> : testez ProRealTime Web et Mobile gratuitement
            </span>
            <small>Le trading sur instruments à effet de levier peut vous exposer à des risques de pertes supérieures aux dépôts.</small>
          </span>
          <span className='vbs-prt-note'><b>4,8</b>/5<small>plus de 1 000 avis</small></span>
          <span className='vbs-prt-btn'>Découvrir →</span>
        </a>
      </div>
    </div>
  );
}
