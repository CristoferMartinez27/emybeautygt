"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const next = useSearchParams().get("next") ?? "/admin";

  const [email, setEmail] = useState("");     // pon aquí tu email admin si quieres autocompletar
  const [password, setPassword] = useState(""); // y tu pass
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!r.ok) {
      const j = await r.json().catch(() => ({}));
      setErr(j?.error || "Error de login");
      return;
    }
    router.push(next);
  }

  return (
    <section className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold">Login Admin</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="rounded-xl bg-pink-600 text-white px-5 py-2 font-semibold">Entrar</button>
      </form>
    </section>
  );
}
