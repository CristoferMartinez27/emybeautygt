// src/app/api/orders/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calcShipping } from "@/lib/shipping";
import type { Prisma } from "@prisma/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function genCode() {
  const y = new Date().getFullYear();
  const r = Math.floor(1000 + Math.random() * 9000);
  return `EM-${y}-${r}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      whatsapp,
      address,
      department,
      shippingType,
      items,
    } = body as {
      customerName: string;
      whatsapp: string;
      address: string;
      department?: string;
      shippingType: "DEPOSITO" | "CONTRAENTREGA";
      items: { productId: number; quantity: number }[];
    };

    if (
      !customerName ||
      !whatsapp ||
      !address ||
      !shippingType ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
    }

    // Traer productos vigentes
    const ids = items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: ids }, isActive: true },
    });
    if (products.length !== items.length) {
      return NextResponse.json({ error: "Producto inválido" }, { status: 400 });
    }
    // Tipo del elemento de products (evita 'any' sin depender de un tipo exportado)
    type Prod = (typeof products)[number];

    // Totales + detalle
    let subtotalCents = 0;
    const orderItemsData = items.map((i) => {
      const prod = products.find((p: Prod) => p.id === i.productId)!;
      const qty = Math.max(1, Math.min(i.quantity, prod.stock));
      const unitPriceCents = prod.priceCents;
      const lineTotalCents = qty * unitPriceCents;
      subtotalCents += lineTotalCents;
      return {
        productId: prod.id,
        quantity: qty,
        unitPriceCents,
        lineTotalCents,
      };
    });

    const ship = calcShipping(subtotalCents, shippingType);
    const shippingProvider =
      shippingType === "DEPOSITO" ? "FORZA" : "CARGO_EXPRESS";

    // Transacción: crear pedido y reducir stock
    const created = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const order = await tx.order.create({
          data: {
            code: genCode(),
            customerName,
            whatsapp,
            address,
            department,
            shippingType,
            shippingProvider,
            subtotalCents,
            shippingCents: ship.shippingCents,
            feeCents: ship.feeCents,
            totalCents: ship.totalCents,
            items: { createMany: { data: orderItemsData } },
          },
        });

        for (const it of orderItemsData) {
          await tx.product.update({
            where: { id: it.productId },
            data: { stock: { decrement: it.quantity } },
          });
        }
        return order;
      }
    );

    // Link de WhatsApp al número de la tienda
    const tiendaWa = "50251190862";
    const texto =
      `Hola Emybeautygt %0A` +
      `Quiero confirmar mi pedido *${created.code}*:%0A` +
      orderItemsData
        .map((i) => {
          const p = products.find((pp: Prod) => pp.id === i.productId)!;
          return `• ${i.quantity}× ${p.shortName || p.name} - Q ${(i.unitPriceCents / 100).toFixed(2)}`;
        })
        .join("%0A") +
      `%0A--------------------%0A` +
      `Subtotal: Q ${(subtotalCents / 100).toFixed(2)}%0A` +
      `Envío: Q ${(ship.shippingCents / 100).toFixed(2)}%0A` +
      (ship.feeCents ? `4%: Q ${(ship.feeCents / 100).toFixed(2)}%0A` : "") +
      `*Total: Q ${(ship.totalCents / 100).toFixed(2)}*%0A%0A` +
      `Nombre: ${customerName}%0AWhatsApp: ${whatsapp}%0ADirección: ${address}%0ADepartamento: ${department || ""}%0A` +
      `Tipo de envío: ${
        shippingType === "DEPOSITO"
          ? "Previo depósito (FORZA)"
          : "Contraentrega (Cargo Express)"
      }`;

    const whatsappUrl = `https://wa.me/${tiendaWa}?text=${texto}`;

    return NextResponse.json({ code: created.code, whatsappUrl });
  } catch (err) {
    console.error("Order API error:", err);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}

