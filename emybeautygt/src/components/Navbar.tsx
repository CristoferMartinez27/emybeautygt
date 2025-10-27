"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/store/cart";
import { useEffect, useState } from "react";

const nav = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/nosotras", label: "Nosotras" },
];

export default function Navbar() {
  const pathname = usePathname();
  const count = useCart((s) => s.count());
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          <span className="text-pink-500">Emy</span>beautygt
        </Link>

        <nav className="flex items-center gap-6">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={`text-sm ${
                pathname === i.href
                  ? "text-pink-500 font-semibold"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/carrito"
            className="relative inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium border"
          >
            Carrito
            {/* Evita mismatch SSR/CSR */}
            {mounted && count > 0 && (
              <span className="ml-2 inline-flex items-center justify-center text-xs font-bold text-white bg-pink-500 rounded-full min-w-[1.25rem] h-5 px-1">
                {count}
              </span>
            )}
          </Link>

          <Link
            href="/catalogo"
            className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-pink-500 text-white hover:bg-pink-600 transition"
          >
            Ver productos
          </Link>
        </div>
      </div>
    </header>
  );
}


