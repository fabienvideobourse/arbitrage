// Session admin signée (cookie httpOnly) — vérifiable côté serveur et dans src/proxy.ts.
// Aucun mot de passe par défaut : ADMIN_PASSWORD doit être défini dans Vercel.

export const ADMIN_COOKIE = 'vb_admin';
const SESSION_HOURS = 12;

function getSecret(): string | null {
  const pwd = process.env.ADMIN_PASSWORD;
  return pwd && pwd.length >= 12 ? pwd : null;
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function sign(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return toHex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message)));
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function checkPassword(candidate: unknown): boolean {
  const secret = getSecret();
  return !!secret && typeof candidate === 'string' && safeEqual(candidate, secret);
}

export async function createSessionToken(): Promise<{ token: string; maxAge: number } | null> {
  const secret = getSecret();
  if (!secret) return null;
  const exp = Date.now() + SESSION_HOURS * 3600 * 1000;
  const payload = `admin:${exp}`;
  return { token: `${exp}.${await sign(payload, secret)}`, maxAge: SESSION_HOURS * 3600 };
}

export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  const secret = getSecret();
  if (!secret || !token) return false;
  const [expStr, sig] = token.split('.');
  const exp = Number(expStr);
  if (!exp || !sig || exp < Date.now()) return false;
  return safeEqual(sig, await sign(`admin:${exp}`, secret));
}
