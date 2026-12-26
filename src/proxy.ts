import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, verifySessionToken } from '@/lib/admin-session';

// Protège l'API : tout ce qui n'est pas explicitement public exige la session admin.

// Lectures publiques (le site en a besoin)
const PUBLIC_GET = [
  /^\/api\/brokers(\/[^/]+)?$/,
  /^\/api\/etfs(\/[^/]+)?$/,
  /^\/api\/offers(\/(?!newsletter$)[^/]+)?$/, // la liste des inscrits reste réservée à l'admin
  /^\/api\/content$/,
];

// Écritures publiques (formulaires et suivi des visiteurs)
const PUBLIC_POST = [
  /^\/api\/admin\/auth$/,
  /^\/api\/waitlist$/,
  /^\/api\/offers\/newsletter$/,
  /^\/api\/affiliate-clicks$/,
  /^\/api\/track-click$/,
  /^\/api\/chat$/,
];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const method = req.method.toUpperCase();

  if (method === 'OPTIONS') return NextResponse.next();
  if ((method === 'GET' || method === 'HEAD') && PUBLIC_GET.some((r) => r.test(pathname))) {
    return NextResponse.next();
  }
  if (method === 'GET' && pathname === '/api/admin/auth') return NextResponse.next();
  if (method === 'POST' && PUBLIC_POST.some((r) => r.test(pathname))) return NextResponse.next();

  const ok = await verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value);
  if (!ok) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  return NextResponse.next();
}

export const config = {
  matcher: ['/api/:path*'],
};
