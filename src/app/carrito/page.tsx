"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { centsToGTQ } from "@/lib/format";

export default function CarritoPage() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const subtotalCents = useCart((s) => s.subtotalCents);

  const subtotal = subtotalCents();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold">Tu carrito</h1>

      {items.length === 0 ? (
        <div className="mt-10">
          <p className="text-gray-600">Aún no has agregado productos.</p>
          <Link href="/catalogo" className="mt-4 inline-flex rounded-xl px-4 py-2 text-sm font-medium bg-pink-500 text-white hover:bg-pink-600">
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4">
            {items.map((i) => (
              <div key={i.productId} className="flex items-center gap-4 border rounded-2xl p-3 bg-white">
                <div className="relative w-24 h-20 bg-gray-50 rounded-lg overflow-hidden">
                  <Image src={i.imageUrl || "/placeholder.png"} alt={i.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{i.name}</div>
                  <div className="text-sm text-gray-600">{centsToGTQ(i.priceCents)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => setQty(i.productId, i.quantity - 1)} className="px-2 py-1 border rounded-lg">-</button>
                    <input
                      value={i.quantity}
                      onChange={(e) => setQty(i.productId, Number(e.target.value || 1))}
                      className="w-14 text-center border rounded-lg py-1"
                      type="number"
                      min={1}
                      max={i.stock}
                    />
                    <button onClick={() => setQty(i.productId, i.quantity + 1)} className="px-2 py-1 border rounded-lg">+</button>
                    <button onClick={() => remove(i.productId)} className="ml-4 text-sm text-red-600 hover:underline">Quitar</button>
                  </div>
                </div>
                <div className="font-bold">{centsToGTQ(i.priceCents * i.quantity)}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between border-t pt-6">
            <div className="text-gray-600">Subtotal</div>
            <div className="text-xl font-extrabold text-pink-600">{centsToGTQ(subtotal)}</div>
          </div>

          <div className="mt-6 flex justify-end">
            <Link href="/checkout" className="inline-flex rounded-xl px-6 py-3 text-base font-semibold bg-pink-500 text-white hover:bg-pink-600">
              Finalizar pedido
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
