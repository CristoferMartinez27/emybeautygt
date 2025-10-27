import Link from "next/link";

export default function Home() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Bienvenida a <span className="text-pink-500">Emybeautygt</span>
          </h1>
          <p className="mt-4 text-gray-600">
            Maquillaje y skincare con envíos a toda Guatemala. Descubre labiales, sombras, delineadores y más.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/catalogo" className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-pink-500 text-white hover:bg-pink-600 transition">
              Ver catálogo
            </Link>
            <a href="https://wa.me/50200000000" target="_blank" className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium border">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-pink-50 p-10 text-center">
          <div className="text-6xl">💄</div>
          <div className="mt-4 font-semibold">Italian Deluxe y más</div>
          <p className="text-sm text-gray-600 mt-1">Productos seleccionados para ti</p>
        </div>
      </div>
    </section>
  );
}
