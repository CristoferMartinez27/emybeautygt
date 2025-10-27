import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const body = await req.json();
  const { name, shortName, priceCents, stock, isActive, categoryName, imageUrl } = body;

  let categoryId: number | undefined;
  if (categoryName) {
    const cat = await prisma.category.upsert({
      where: { name: categoryName },
      update: {},
      create: { name: categoryName },
    });
    categoryId = cat.id;
  }

  const updated = await prisma.product.update({
    where: { id },
    data: {
      name,
      shortName,
      priceCents,
      stock,
      isActive,
      ...(categoryId ? { categoryId } : {}),
      ...(imageUrl
        ? {
            images: {
              upsert: {
                where: { id: 0 }, // truco: forzamos create si no hay imagen
                update: { url: imageUrl },
                create: { url: imageUrl },
              },
            },
          }
        : {}),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
