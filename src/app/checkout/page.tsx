"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";
import { centsToGTQ } from "@/lib/format";
import { calcShipping, ShippingType } from "@/lib/shipping";

const DEPARTAMENTOS = [
  "Alta Verapaz","Baja Verapaz","Chimaltenango","Chiquimula","El Progreso","Escuintla","Guatemala",
  "Huehuetenango","Izabal","Jalapa","Jutiapa","Petén","Quetzaltenango","Quiché","Retalhuleu",
  "Sacatepéquez","San Marcos","Santa Rosa","Sololá","Suchitepéquez","Totonicapán","Zacapa"
];

export default function CheckoutPage() {
  const router = useRouter();

  const items = useCart((s) => s.items);
  const getSubtotal = useCart((s) => s.subtotalCents);
  const clear = useCart((s) => s.clear);

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [department, setDepartment] = useState("Guatemala");
  const [shippingType, setShippingType] = useState<ShippingType>("DEPOSITO");

  const subtotal = getSubtotal();
  const shipping = calcShipping(subtotal, shippingType);

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (items.length === 0) return alert("Tu carrito está vacío.");

  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerName: name,
      whatsapp,
      address,
      department,
      shippingType,
      items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
    }),
  });

  // 🔎 Intentamos JSON, y si falla, mostramos el texto crudo (HTML del error)
  const clone = res.clone();
  let payload: any = null;
  try {
    payload = await res.json();
  } catch {
    try {
      const raw = await clone.text();
      console.error("Order error RAW:", raw); // aquí verás el HTML o el error del servidor
    } catch {
      // ignore
    }
  }

  if (!res.ok) {
    const msg = payload?.error || `Error creando el pedido (HTTP ${res.status}). Revisa la consola.`;
    console.error("Order error payload:", payload);
    alert(msg);
    return;
  }

  // Éxito
  clear();
  router.push(
    `/checkout/success?code=${encodeURIComponent(payload.code)}&wa=${encodeURIComponent(payload.whatsappUrl)}`
  );
}
  
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold">Finalizar pedido</h1>

      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        {/* Formulario */}
        <form onSubmit={handleSubmit} className="rounded-2xl border p-6 bg-white space-y-4">
          <div>
            <label className="block text-sm font-semibold">Nombre completo</label>
            <input
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">WhatsApp para contactarte</label>
            <input
              value={whatsapp}
              onChange={(e)=>setWhatsapp(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Dirección</label>
            <textarea
              value={address}
              onChange={(e)=>setAddress(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
              rows={3}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Departamento</label>
            <select
              value={department}
              onChange={(e)=>setDepartment(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
            >
              {DEPARTAMENTOS.map((d)=> <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold">Tipo de envío</label>
            <div className="mt-2 flex gap-4">
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="ship"
                  checked={shippingType==="DEPOSITO"}
                  onChange={()=>setShippingType("DEPOSITO")}
                />
                <span>Previo depósito (FORZA) – Q25</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="ship"
                  checked={shippingType==="CONTRAENTREGA"}
                  onChange={()=>setShippingType("CONTRAENTREGA")}
                />
                <span>Contraentrega (Cargo Express)  Q30 + 4% del total</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 inline-flex rounded-xl px-6 py-3 text-base font-semibold bg-pink-500 text-white hover:bg-pink-600"
          >
            Crear pedido
          </button>
        </form>

        {/* Resumen */}
        <div className="rounded-2xl border p-6 bg-white">
          <h2 className="text-xl font-semibold">Resumen</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i)=>(
              <li key={i.productId} className="flex justify-between text-sm">
                <span>{i.quantity}× {i.name}</span>
                <span className="font-semibold">{centsToGTQ(i.priceCents * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span><span>{centsToGTQ(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío</span><span>{centsToGTQ(shipping.shippingCents)}</span>
            </div>
            {shippingType==="CONTRAENTREGA" && (
              <div className="flex justify-between">
                <span>4% Contraentrega</span><span>{centsToGTQ(shipping.feeCents)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-pink-600 text-lg mt-2">
              <span>Total</span><span>{centsToGTQ(shipping.totalCents)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

