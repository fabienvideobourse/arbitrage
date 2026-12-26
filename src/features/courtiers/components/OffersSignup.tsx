'use client';

import { useState } from 'react';

/** Encart d'inscription aux offres (liste Brevo « Offres comparatif »). */
export function OffersSignup() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    setMsg('');
    try {
      const res = await fetch('/comparatif/api/offers/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setState('ok'); return; }
      setState('error');
      setMsg(data.error || "L'inscription n'a pas fonctionné. Réessayez.");
    } catch {
      setState('error');
      setMsg('Connexion impossible. Réessayez.');
    }
  }

  return (
    <section className='vbs-signup' aria-labelledby='vbs-signup-t'>
      <div>
        <h2 id='vbs-signup-t'>Recevez les nouveaux codes promo et bonus des courtiers</h2>
        <p>Un e-mail quand une offre intéressante sort, rien de plus. Désinscription en un clic.</p>
      </div>
      {state === 'ok' ? (
        <p className='vbs-signup-ok' role='status'>C&apos;est noté, vous recevrez les prochaines offres.</p>
      ) : (
        <form onSubmit={submit}>
          <label className='sr-only' htmlFor='vbs-signup-e'>Votre adresse e-mail</label>
          <input id='vbs-signup-e' type='email' required autoComplete='email' placeholder='votre@email.com' value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type='submit' disabled={state === 'loading'}>{state === 'loading' ? 'Envoi…' : "S'inscrire"}</button>
          {state === 'error' && <p role='alert'>{msg}</p>}
        </form>
      )}
    </section>
  );
}
