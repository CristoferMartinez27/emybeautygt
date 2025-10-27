import Link from "next/link";

export default function SuccessPage({ searchParams }: { searchParams?: { code?: string; wa?: string } }) {
  const code = searchParams?.code || "—";
  const wa = searchParams?.wa;

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
      <h1 className="text-3xl font-extrabold text-pink-600">¡Pedido casi creado!</h1>
      <p className="mt-4">Tu código de pedido es <span className="font-mono font-bold">{code}</span>.</p>
      <p className="mt-1 text-gray-600">! Haz Click en "Enviar Pedido" para coordinar el envío via Whatsapp !</p>

      <div className="mt-6 flex gap-3 justify-center">
        {wa && <a href={wa} target="_blank" className="inline-flex rounded-xl px-5 py-3 bg-pink-500 text-white hover:bg-pink-600">Enviar Pedido</a>}
        
      </div>
    </section>
  );
}
