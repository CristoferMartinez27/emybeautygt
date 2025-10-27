"use client";

import Image from "next/image";
import { centsToGTQ } from "@/lib/format";
import { useCart } from "@/store/cart";

type ProductWithRelations = {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  priceCents: number;
  stock: number;
  images: { id: number; url: string; productId: number }[];
  category: { id: number; name: string; slug: string };
};

export default function ProductCard({ p }: { p: ProductWithRelations }) {
  const add = useCart((s) => s.add);
  const img = p.images[0]?.url || "/placeholder.png";

  return (
    <div className="rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition bg-white overflow-hidden">
      <div className="relative aspect-[4/3] bg-gray-50">
        <Image src={img} alt={p.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <div className="text-xs text-gray-500">{p.category.name}</div>
        <h3 className="mt-1 font-semibold line-clamp-1">{p.shortName}</h3>
        <div className="mt-1 font-bold text-pink-500">{centsToGTQ(p.priceCents)}</div>

        {p.stock <= 0 ? (
          <div className="mt-3 text-xs text-red-600 font-medium">Sin stock</div>
        ) : (
          <button
            onClick={() =>
              add(
                {
                  productId: p.id,
                  slug: p.slug,
                  name: p.shortName || p.name,
                  imageUrl: img,
                  priceCents: p.priceCents,
                  stock: p.stock,
                },
                1
              )
            }
            className="mt-3 inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium bg-pink-500 text-white hover:bg-pink-600 transition w-full"
          >
            Agregar al carrito
          </button>
        )}
      </div>
    </div>
  );
}


