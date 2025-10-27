"use client";

import { useEffect, useState } from "react";
import { centsToGTQ } from "@/lib/format";

type Prod = {
  id: number;
  name: string;
  shortName: string | null;
  priceCents: number;
  stock: number;
  isActive: boolean;
  category: { name: string } | null;
  images: { url: string }[];
};

export default function AdminProductsPage() {
  const [items, setItems] = useState<Prod[]>([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");

  // crear rápido
  const [name, setName] = useState("");
  const [shortName, setShort] = useState("");
  const [price, setPrice] = useState("0.00");
  const [stock, setStock] = useState(0);
  const [categoryName, setCategoryName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function load() {
    const u = new URL("/api/admin/products", window.location.origin);
    if (q) u.searchParams.set("q", q);
    if (cat) u.searchParams.set("category", cat);
    const r = await fetch(u.toString());
    const j = await r.json();
    setItems(j);
  }

  useEffect(() => {
    load();
  }, []);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        shortName,
        priceCents: Math.round((parseFloat(price || "0") || 0) * 100),
        stock,
        categoryName,
        imageUrl,
      }),
    });
    if (!r.ok) return alert("Error creando producto");
    setName(""); setShort(""); setPrice("0.00"); setStock(0); setCategoryName(""); setImageUrl("");
    await load();
  }

  async function del(id: number) {
    if (!confirm("¿Eliminar producto?")) return;
    const r = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (!r.ok) return alert("Error eliminando");
    await load();
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Lista y filtros */}
      <div className="lg:col-span-2">
        <div className="flex flex-wrap gap-2 mb-4">
          <input
            placeholder="Buscar..."
            value={q}
            onChange={e=>setQ(e.target.value)}
            className="border rounded-xl px-3 py-2"
          />
          <input
            placeholder="Categoría (ej: Labiales)"
            value={cat}
            onChange={e=>setCat(e.target.value)}
            className="border rounded-xl px-3 py-2"
          />
          <button onClick={load} className="rounded-xl px-4 py-2 border">Filtrar</button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {items.map(p => (
            <div key={p.id} className="rounded-2xl border p-4 flex gap-4">
              <img
                src={p.images?.[0]?.url || "/next.svg"}
                alt={p.name}
                className="w-24 h-24 object-cover rounded-xl"
              />
              <div className="flex-1">
                <div className="text-xs text-gray-500">{p.category?.name || "Sin categoría"}</div>
                <div className="font-semibold">{p.shortName || p.name}</div>
                <div className="text-pink-600 font-bold">{centsToGTQ(p.priceCents)}</div>
                <div className="text-xs mt-1">
                  Stock: <b>{p.stock}</b>{" "}
                  {p.stock <= 0 && (
                    <span className="ml-2 inline-flex text-[10px] px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-semibold">
                      Sin stock
                    </span>
                  )}
                </div>
              </div>
              <button onClick={()=>del(p.id)} className="text-sm border rounded-xl px-3 h-9">Eliminar</button>
            </div>
          ))}
        </div>
      </div>

      {/* Crear rápido */}
      <aside>
        <h2 className="text-xl font-semibold mb-3">Crear producto</h2>
        <form onSubmit={create} className="space-y-3">
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} />
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Nombre corto" value={shortName} onChange={e=>setShort(e.target.value)} />
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Precio (Q)" value={price} onChange={e=>setPrice(e.target.value)} />
          <input type="number" className="w-full border rounded-xl px-3 py-2" placeholder="Stock" value={stock} onChange={e=>setStock(parseInt(e.target.value||"0"))} />
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Categoría (ej: Labiales)" value={categoryName} onChange={e=>setCategoryName(e.target.value)} />
          <input className="w-full border rounded-xl px-3 py-2" placeholder="URL de imagen" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} />
          <button className="rounded-xl bg-pink-600 text-white px-5 py-2 font-semibold">Crear</button>
        </form>
      </aside>
    </div>
  );
}
