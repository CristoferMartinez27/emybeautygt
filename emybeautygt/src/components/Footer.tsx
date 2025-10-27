import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 sm:grid-cols-3">
        {/* Marca */}
        <div>
          <h3 className="font-extrabold text-2xl text-pink-600">Emybeautygt</h3>
          <p className="text-base text-gray-700 mt-3">
            Cosméticos y skincare en Guatemala.
          </p>
          <p className="text-base text-gray-700 mt-2">
            Envíos a los 22 departamentos.
          </p>
        </div>

        {/* Enlaces */}
        <div>
          <h4 className="font-semibold text-lg">Enlaces</h4>
          <ul className="mt-3 space-y-2 text-base">
            <li>
              <Link className="hover:underline" href="/">Inicio</Link>
            </li>
            <li>
              <Link className="hover:underline" href="/catalogo">Catálogo</Link>
            </li>
            <li>
              <Link className="hover:underline" href="/nosotras">Nosotras</Link>
            </li>
          </ul>
        </div>

        {/* Redes */}
        <div>
          <h4 className="font-semibold text-lg">Redes</h4>
          <ul className="mt-3 space-y-2 text-base">
            <li>
              <a
                className="hover:underline text-pink-600"
                href="https://www.instagram.com/emybeautygt?igsh=N3VjOTAxcXpxcmt3"
                target="_blank"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className="hover:underline text-pink-600"
                href="https://www.facebook.com/share/1JhiEmfihA/"
                target="_blank"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                className="hover:underline text-pink-600"
                href="https://wa.me/50251190862"
                target="_blank"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-600 pb-8">
        © {new Date().getFullYear()} <span className="font-semibold">EMY BEAUTY GT</span>
      </div>
    </footer>
  );
}

