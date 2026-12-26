import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase';

// Formulaire Brevo « Offres comparatif » (liste 41). Adresse publique : pas de clé API,
// donc pas concerné par le blocage des IP non autorisées (celles de Vercel changent).
const BREVO_FORM_URL =
  'https://627da4ce.sibforms.com/serve/MUIFAGKOL3fJNzJBGaoe9KKsNLfKUu2UjM_N89OTUEZ3ZbShVM7hNuZaFulYv4ihvF-ENSO-e6hUaXM7nvuNZjNkxswlYrUQU_DjiH1-TAOYYVeRaPl9wiTLTk6LGTHWkhU0X_EpR9k6EO7I6_43bS79LiSyckSxBw9GOvikT2FTSz-uZpDKBT9Wrzxsg5XuAgml_tLjVo3KntGV';

async function pushToBrevo(email: string): Promise<void> {
  const res = await fetch(`${BREVO_FORM_URL}?isAjax=1`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    // email_address_check est le champ piège anti-robots : il doit rester vide
    body: new URLSearchParams({ EMAIL: email, email_address_check: '', locale: 'fr', html_type: 'simple' }),
    signal: AbortSignal.timeout(8000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    console.error('[Brevo] Inscription refusée:', res.status, data?.message ?? 'réponse illisible');
  } else {
    console.log('[Brevo] Inscription transmise');
  }
}

// GET — liste des inscrits (admin)
export async function GET() {
  const { data, error } = await supabase
    .from('offers_newsletter')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return NextResponse.json([], { status: 200 });
  return NextResponse.json(data);
}

// POST — inscription newsletter (Supabase + Brevo)
export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Email invalide' }, { status: 400 });
  }

  const clean = email.toLowerCase().trim();

  const { data: existing } = await supabase
    .from('offers_newsletter')
    .select('email')
    .eq('email', clean)
    .single();

  if (existing) {
    return NextResponse.json({ error: 'Vous êtes déjà inscrit !' }, { status: 409 });
  }

  const { error } = await supabase
    .from('offers_newsletter')
    .insert({ email: clean });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Attendre Brevo (au lieu de fire-and-forget) pour éviter la coupure
  try {
    await pushToBrevo(clean);
  } catch (e) {
    console.error('[Brevo] Exception:', e);
  }

  return NextResponse.json({ success: true });
}

// DELETE — supprimer un inscrit
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const { error } = await supabase
    .from('offers_newsletter')
    .delete()
    .eq('id', Number(id));
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}