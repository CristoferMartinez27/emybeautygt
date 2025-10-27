export default function NosotrasPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-base leading-relaxed">
      <h1 className="text-4xl font-extrabold text-pink-600">Nosotras</h1>
      <p className="mt-6 text-gray-800 text-lg">
        Emybeautygt nació con mucho amor y sueños grandes. Somos un emprendimiento guatemalteco
        creado por mujeres apasionadas por el mundo de la belleza. Nuestra meta es llevar productos
        de calidad a cada rincón del país, siempre con un toque especial: cariño en cada envío,
        atención cercana y precios justos.
      </p>
      <p className="mt-4 text-gray-800 text-lg">
        Trabajamos con marcas confiables y elegimos cada producto pensando en ti. Hacemos envíos a
        los 22 departamentos de Guatemala, porque queremos que cada persona, sin importar dónde se
        encuentre, pueda consentirse.
      </p>

      <div className="mt-8 space-y-3 text-lg">
        <div>
          <span className="font-semibold">Instagram:</span>{" "}
          <a
            className="text-pink-600 hover:underline"
            href="https://www.instagram.com/emybeautygt?igsh=N3VjOTAxcXpxcmt3"
            target="_blank"
          >
            /emybeautygt
          </a>
        </div>
        <div>
          <span className="font-semibold">Facebook:</span>{" "}
          <a
            className="text-pink-600 hover:underline"
            href="https://www.facebook.com/share/1JhiEmfihA/"
            target="_blank"
          >
            /emybeautygt
          </a>
        </div>
        <div>
          <span className="font-semibold">WhatsApp:</span>{" "}
          <a
            className="text-pink-600 hover:underline"
            href="https://wa.me/50251190862"
            target="_blank"
          >
            +502 51190862
          </a>
        </div>
        <div>
          <span className="font-semibold">Correo:</span>{" "}
          <span className="text-gray-800">contacto@emybeautygt.com</span>
        </div>
      </div>
    </section>
  );
}

