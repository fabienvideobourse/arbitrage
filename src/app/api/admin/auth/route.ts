import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, checkPassword, createSessionToken, verifySessionToken } from "@/lib/admin-session";

// GET — la session admin est-elle valide ? (utilisé par le layout admin)
export async function GET(req: NextRequest) {
  const ok = await verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value);
  return NextResponse.json({ authenticated: ok }, { status: ok ? 200 : 401 });
}

// POST — connexion : vérifie le mot de passe et pose un cookie httpOnly signé
export async function POST(req: NextRequest) {
  const { password } = await req.json().catch(() => ({ password: null }));

  if (!checkPassword(password)) {
    return NextResponse.json({ error: "Mot de passe incorrect" }, { status: 401 });
  }

  const session = await createSessionToken();
  if (!session) {
    return NextResponse.json({ error: "ADMIN_PASSWORD non configuré" }, { status: 500 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_COOKIE, session.token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return res;
}

// DELETE — déconnexion
export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 0 });
  return res;
}
