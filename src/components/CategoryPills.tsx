import Link from "next/link";

export default function CategoryPills({
  items,
  current,
}: {
  items: { name: string; slug: string }[];
  current?: string;
}) {
  const base =
    "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium";
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/catalogo"
        className={`${base} ${
          !current ? "border-pink-500 text-pink-600" : "border-gray-300 text-gray-700 hover:border-gray-400"
        }`}
      >
        Todas
      </Link>
      {items.map((c) => (
        <Link
          key={c.slug}
          href={`/catalogo?c=${c.slug}`}
          className={`${base} ${
            current === c.slug
              ? "border-pink-500 text-pink-600"
              : "border-gray-300 text-gray-700 hover:border-gray-400"
          }`}
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
}
