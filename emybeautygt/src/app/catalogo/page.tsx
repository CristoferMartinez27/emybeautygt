import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import CategoryPills from "@/components/CategoryPills";

export const dynamic = "force-dynamic";

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams?: { c?: string };
}) {
  const c = searchParams?.c;

  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true },
    }),
    prisma.product.findMany({
      where: { isActive: true, ...(c ? { category: { slug: c } } : {}) },
      include: { images: true, category: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Catálogo</h1>
      </div>

      <div className="mt-4">
        <CategoryPills items={categories} current={c} />
      </div>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>

      {products.length === 0 && (
        <p className="mt-10 text-center text-gray-500">
          No hay productos en esta categoría por ahora.
        </p>
      )}
    </section>
  );
}
