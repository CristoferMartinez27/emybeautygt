import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const cat = searchParams.get("category") ?? "";

  const products = await prisma.product.findMany({
    where: {
      AND: [
        q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { shortName: { contains: q, mode: "insensitive" } },
              ],
            }
          : {},
        cat ? { category: { name: { equals: cat, mode: "insensitive" } } } : {},
      ],
    },
    include: { category: true, images: true },
    orderBy: { id: "desc" },
    take: 100,
  });

  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, shortName, priceCents, stock, categoryName, imageUrl } = body;

  if (!name || typeof priceCents !== "number" || !categoryName) {
    return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
  }

  const cat = await prisma.category.upsert({
   where: { name: categoryName },
    update: {},
    create: { name: categoryName },
  });

  const p = await prisma.product.create({
    data: {
      name,
      shortName,
      priceCents,
      stock: stock ?? 0,
      isActive: true,
      categoryId: cat.id,
      images: imageUrl ? { create: { url: imageUrl } } : undefined,
    },
  });

  return NextResponse.json(p);
}
