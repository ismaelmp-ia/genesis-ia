import Reveal from "./Reveal";

const servicios = [
  {
    nombre: "Chatbot 24/7",
    texto: "Atiende WhatsApp, Instagram, Messenger, Telegram y tu web a la vez. Resuelve dudas con tu información real, da precios y agenda citas.",
    para: "Si contestas tarde o siempre lo mismo",
  },
  {
    nombre: "Agente de voz",
    texto: "Contesta las llamadas que entran con voz natural, filtra quién va en serio, agenda la cita y te deja anotado lo que necesita a una persona.",
    para: "Si se te escapan llamadas",
  },
  {
    nombre: "Anuncios y campañas",
    texto: "Vídeos publicitarios de aspecto cinematográfico hechos con IA y campañas en Instagram y Facebook, gestionadas mes a mes.",
    para: "Si dependes del boca a boca",
  },
  {
    nombre: "Webs y landings",
    texto: "Páginas que explican lo que vendes y llevan a una acción concreta: escribirte, llamarte o reservar.",
    para: "Si tu web no te trae clientes",
  },
];

const Servicios = () => (
  <section id="servicios" className="papel">
    <div className="marco py-24 md:py-36">
      <Reveal>
        <h2 className="titular titulo">Cuatro formas de no <em>perder clientes</em></h2>
      </Reveal>
      <ul className="mt-14 md:mt-24">
        {servicios.map((s) => (
          <li key={s.nombre} className="servicio">
            <h3 className="titular text-4xl md:text-6xl lg:col-span-6">{s.nombre}</h3>
            <div className="lg:col-span-6">
              <p className="text-lg leading-relaxed">{s.texto}</p>
              <p className="mt-3 text-[#6B6B6B]">{s.para}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Servicios;
