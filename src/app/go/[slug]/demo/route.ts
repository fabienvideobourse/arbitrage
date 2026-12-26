import { NextRequest, NextResponse, after } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { isRealVisit } from '@/lib/is-bot';
import { withLabel } from '@/lib/affiliate-label';
import { demoSource, getGoLinks } from '@/lib/go-links';

// Voie de secours (sans JavaScript, liens copiés) : GoDirect envoie normalement
// le visiteur directement chez le courtier.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const link = (await getGoLinks())[slug];
  const url = link?.[2];
  if (!url) return NextResponse.redirect(new URL('/comparatif/brokers', request.url));

  const source = demoSource(request.nextUrl.searchParams.get('src'));

  // Le clic est enregistré après la réponse, pour ne pas faire attendre le visiteur
  if (isRealVisit(request.headers)) after(async () => {
    const { error } = await supabaseAdmin.from('affiliate_clicks').insert({
      broker_id: slug,
      broker_name: link[0],
      source,
      user_agent: request.headers.get('user-agent') ?? null,
      ip_address: request.headers.get('x-forwarded-for')?.split(',')[0] ?? null,
    });
    if (error) console.error('Tracking insert error:', error.message);
  });

  return NextResponse.redirect(withLabel(slug, url, source));
}
