import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">Panel Admin</h1>

        {/* Botón de salir: redirige desde el API */}
        <form action="/api/auth/logout" method="post">
          <button className="text-sm border rounded-xl px-4 py-2">Salir</button>
        </form>
      </header>

      <nav className="mt-6 flex gap-4 text-sm">
        <Link className="hover:underline" href="/admin">Dashboard</Link>
        <Link className="hover:underline" href="/admin/products">Productos</Link>
      </nav>

      <main className="mt-8">{children}</main>
    </div>
  );
}
