import type { ReactNode } from "react";
import Reveal from "./Reveal";

const Mensaje = ({ mio, children }: { mio?: boolean; children: ReactNode }) => (
  <p className={`mensaje ${mio ? "mensaje-agente" : ""}`}>{children}</p>
);

const Chat = () => (
  <div className="pantalla space-y-3">
    <Mensaje>Hola, ¿el piso de la calle Mayor sigue disponible?</Mensaje>
    <Mensaje mio>¡Hola! Sí, sigue disponible: 3 habitaciones, 95 m² y balcón. ¿Buscas para vivir o para invertir?</Mensaje>
    <Mensaje>Para vivir. ¿Se puede ver esta semana?</Mensaje>
    <Mensaje mio>Claro. Tengo el jueves a las 17:30 o el viernes a las 10:00. ¿Cuál te va mejor?</Mensaje>
    <Mensaje>El jueves, perfecto</Mensaje>
  </div>
);

const alturas = [18, 34, 58, 26, 72, 44, 88, 52, 30, 64, 96, 40, 70, 28, 54, 82, 36, 60, 22, 48, 76, 32, 56, 20];

const Llamada = () => (
  <div className="pantalla">
    <div className="flex items-baseline justify-between text-sm text-white/60">
      <span>Llamada entrante</span>
      <span>01:24</span>
    </div>
    <div className="onda" aria-hidden="true">
      {alturas.map((a, i) => (
        <span key={i} style={{ height: `${a}%`, animationDelay: `${(i % 7) * 0.13}s` }} />
      ))}
    </div>
    <p className="titular italic text-2xl leading-snug">
      «Perfecto, le apunto para hoy a las diez. ¿Me deja un teléfono de contacto?»
    </p>
  </div>
);

const agenda = [
  ["10:00", "Llamada de vuelta", "Quiere vender su piso"],
  ["12:30", "Consulta por Instagram", "Pregunta por un alquiler"],
  ["17:30", "Visita en calle Mayor", "Busca para vivir"],
];

const Agenda = () => (
  <div className="pantalla">
    <p className="text-sm text-white/60 mb-3">Jueves</p>
    {agenda.map(([hora, que, detalle]) => (
      <div key={hora} className="flex gap-6 py-4 border-t border-white/10">
        <span className="titular text-2xl w-20 shrink-0">{hora}</span>
        <span>
          <span className="block font-medium">{que}</span>
          <span className="block text-sm text-white/60 mt-0.5">{detalle}</span>
        </span>
      </div>
    ))}
  </div>
);

const escenas = [
  {
    hora: "23:14",
    titulo: "Entra un mensaje.",
    texto: "Alguien pregunta por WhatsApp cuando ya has cerrado. El agente responde al momento con la información de tu negocio y propone una cita.",
    pieza: <Chat />,
  },
  {
    hora: "07:52",
    titulo: "Suena el teléfono.",
    texto: "Todavía no has llegado. Una voz natural contesta, entiende qué necesita quien llama y le busca hueco en tu agenda.",
    pieza: <Llamada />,
  },
  {
    hora: "09:00",
    titulo: "Llegas tú.",
    texto: "Las conversaciones están resumidas y las citas, puestas. Empiezas el día sabiendo a quién llamar primero.",
    pieza: <Agenda />,
  },
];

const Noche = () => (
  <section id="noche" className="marco py-24 md:py-40">
    <Reveal>
      <h2 className="titular titulo max-w-4xl">
        Lo que pasa <em className="oro">mientras no estás</em>
      </h2>
      <p className="mt-6 text-white/60 max-w-lg">
        Una noche cualquiera en una inmobiliaria. Ejemplo ilustrativo, con datos inventados.
      </p>
    </Reveal>

    <div className="mt-16 md:mt-28 space-y-24 md:space-y-40">
      {escenas.map((e) => (
        <article key={e.hora} className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <Reveal className="lg:col-span-7">
            <p className="hora-escena">{e.hora}</p>
            <h3 className="titular text-3xl md:text-5xl mt-6 md:mt-10">{e.titulo}</h3>
            <p className="mt-5 text-lg leading-relaxed text-white/70 max-w-md">{e.texto}</p>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5">{e.pieza}</Reveal>
        </article>
      ))}
    </div>
  </section>
);

export default Noche;
