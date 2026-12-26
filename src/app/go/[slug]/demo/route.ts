import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { withLabel } from '@/lib/affiliate-label';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const { data } = await supabaseAdmin
    .from('brokers')
    .select('demo_url, name')
    .eq('slug', slug)
    .single();

  if (!data?.demo_url) {
    return NextResponse.redirect(new URL('/comparatif/brokers', request.url));
  }

  // Source préfixée 'demo-' pour distinguer des clics affiliés dans le tracking
  const rawSrc = request.nextUrl.searchParams.get('src') || '';
  const source = rawSrc.startsWith('demo') ? rawSrc : `demo-${rawSrc || 'direct'}`;

  try {
    await supabaseAdmin.from('affiliate_clicks').insert({
      broker_id:   slug,
      broker_name: data.name,
      source,
      user_agent: request.headers.get('user-agent') ?? null,
      ip_address: request.headers.get('x-forwarded-for')?.split(',')[0] ?? null,
    });
  } catch (err) {
    console.error('Demo tracking error:', err);
  }

  return NextResponse.redirect(withLabel(slug, data.demo_url, source));
}