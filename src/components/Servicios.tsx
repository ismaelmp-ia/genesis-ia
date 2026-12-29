import Reveal from "./Reveal";

const servicios = [
  {
    nombre: "Agente de voz",
    texto: "Contesta las llamadas que entran con voz natural, filtra quién va en serio, agenda la cita y te deja anotado lo que necesita a una persona.",
    para: "Si se te escapan llamadas",
  },
  {
    nombre: "Chatbot 24/7",
    texto: "Atiende WhatsApp, Instagram, Messenger, Telegram y tu web a la vez. Resuelve dudas con tu información real, da precios y agenda citas.",
    para: "Si contestas tarde o siempre lo mismo",
  },
  {
    nombre: "ListaPro",
    texto: "Subes los datos y las fotos de una propiedad y salen el anuncio, la ficha en PDF, la imagen para Instagram y un reel vertical.",
    para: "Si publicar cada piso te lleva la tarde",
    ver: true,
  },
  {
    nombre: "Render 3D",
    texto: "Convertimos el plano de una propiedad en un recorrido en vídeo, con muebles, luz y cada habitación, para enseñarla antes de que exista.",
    para: "Si vendes sobre plano o el inmueble está vacío",
    ver: true,
  },
];

const Servicios = () => (
  <section id="servicios" className="papel">
    <div className="marco py-24 md:py-36">
      <Reveal>
        <h2 className="titular titulo">Dos para cualquier negocio. <em>Dos para inmobiliarias.</em></h2>
      </Reveal>
      <ul className="mt-14 md:mt-24">
        {servicios.map((s) => (
          <li key={s.nombre} className="servicio">
            <h3 className="titular text-4xl md:text-6xl lg:col-span-6">{s.nombre}</h3>
            <div className="lg:col-span-6">
              <p className="text-lg leading-relaxed">{s.texto}</p>
              <p className="mt-3 text-[#6B6B6B]">{s.para}</p>
              {s.ver && (
                <a href="#trabajos" className="inline-block mt-2 py-2 font-semibold underline underline-offset-8 decoration-1 hover:text-[#8F6A10]">
                  Ver un ejemplo de {s.nombre}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Servicios;
