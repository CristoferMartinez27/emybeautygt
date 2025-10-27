import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const ok = await verifyAdmin(email, password);
  if (!ok) {
    return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin_session", "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8h
  });
  return res;
}
