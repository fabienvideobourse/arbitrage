import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { isBot } from '@/lib/is-bot';
import { getGoLinks } from '@/lib/go-links';

// Suivi des clics affiliés depuis le site WordPress (videobourse.fr).
// Appelé en navigator.sendBeacon par un petit script présent sur toutes les pages.
// Les lignes sont enregistrées dans affiliate_clicks avec une source "site:<chemin>".

const BROKERS: Array<[RegExp, string, string]> = [
  [/interactive\s*brokers|ibkr|interactivebrokers/i, 'interactive-brokers', 'Interactive Brokers'],
  [/bourse\s*direct|boursedirect/i, 'bourse-direct', 'Bourse Direct'],
  [/saxo/i, 'saxo-banque', 'Saxo Banque'],
  [/\bxtb\b|xtb\.com/i, 'xtb', 'XTB'],
  [/avatrade|avapartner|ava(options|futures|social)/i, 'avatrade', 'AvaTrade'],
  [/\big\b|iggroup|ig\.com/i, 'ig', 'IG'],
  [/darwinex/i, 'darwinex', 'Darwinex'],
  [/pepperstone/i, 'pepperstone', 'Pepperstone'],
  [/etoro/i, 'etoro', 'eToro'],
  [/tradeify/i, 'tradeify', 'Tradeify'],
  [/trade\s*republic|traderepublic/i, 'trade-republic', 'Trade Republic'],
  [/swissquote/i, 'swissquote', 'Swissquote'],
  [/degiro/i, 'degiro', 'DEGIRO'],
  [/bitvavo/i, 'bitvavo', 'Bitvavo'],
  [/okx/i, 'okx', 'OKX'],
  [/prorealtime/i, 'prorealtime', 'ProRealTime'],
];

const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '');

export async function POST(request: NextRequest) {
  if (isBot(request.headers.get('user-agent'))) return new NextResponse(null, { status: 204 });
  try {
    const raw = await request.text();
    const body = JSON.parse(raw || '{}');

    // Boutons du comparatif (GoDirect) : même enregistrement que la redirection /go
    if (body.slug) {
      const slug = clip(body.slug, 60);
      const link = (await getGoLinks())[slug];
      if (!link) return new NextResponse(null, { status: 204 });
      const { error } = await supabaseAdmin.from('affiliate_clicks').insert({
        broker_id: slug,
        broker_name: link[0],
        source: clip(body.source, 80) || 'direct',
        user_agent: request.headers.get('user-agent') ?? null,
        ip_address: request.headers.get('x-forwarded-for')?.split(',')[0] ?? null,
      });
      if (error) console.error('track-click insert error:', error.message);
      return new NextResponse(null, { status: 204 });
    }

    const url = clip(body.url, 500);
    const label = clip(body.label, 120);
    const page = clip(body.page, 200) || '/';
    const place = clip(body.place, 40);
    if (!/^https?:\/\//.test(url)) return new NextResponse(null, { status: 204 });

    let host = '';
    try { host = new URL(url).hostname.replace(/^www\./, ''); } catch { /* ignore */ }
    if (!host || host.endsWith('videobourse.fr')) return new NextResponse(null, { status: 204 });

    // Le texte du lien est plus fiable que l'URL (réseaux d'affiliation génériques).
    const hay = `${label} ${url}`;
    const hit = BROKERS.find(([re]) => re.test(label)) ?? BROKERS.find(([re]) => re.test(hay));
    const broker_id = hit ? hit[1] : host;
    const broker_name = hit ? hit[2] : host;

    const { error } = await supabaseAdmin.from('affiliate_clicks').insert({
      broker_id,
      broker_name,
      source: `site:${page}${place ? `#${place}` : ''}`.slice(0, 250),
      user_agent: request.headers.get('user-agent') ?? null,
      ip_address: request.headers.get('x-forwarded-for')?.split(',')[0] ?? null,
    });
    if (error) console.error('track-click insert error:', error.message);
  } catch (err) {
    console.error('track-click error:', err);
  }
  return new NextResponse(null, { status: 204 });
}
