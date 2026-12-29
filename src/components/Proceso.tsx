import Reveal from "./Reveal";

const pasos = [
  ["Diagnóstico gratis", "Miramos cómo te llegan los clientes y dónde se pierden. Si la IA no te va a ayudar, te lo decimos."],
  ["Lo construimos", "Preparamos tu agente con la información de tu negocio. En principio, dos semanas desde que arranca el proyecto."],
  ["Lo ponemos en marcha", "Se conecta a tus canales y lo cuidamos cada mes para que siga funcionando bien."],
];

const tratos = [
  ["Mitad y mitad", "La mitad al empezar y la otra cuando está entregado y funcionando."],
  ["Sin permanencia", "El mantenimiento se cancela avisando con un mes de antelación."],
];

const Proceso = () => (
  <section id="proceso" className="border-t border-white/10">
    <div className="marco py-24 md:py-36 grid lg:grid-cols-12 gap-14 lg:gap-8">
      <div className="lg:col-span-5">
        <h2 className="titular titulo lg:sticky lg:top-32">Tu agente, de la primera charla a <em className="oro">funcionando</em></h2>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <ol>
          {pasos.map(([t, d], i) => (
            <li key={t} className="paso">
              <span className="titular text-5xl md:text-6xl oro" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="titular text-2xl md:text-3xl">{t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/70">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <dl className="mt-6 grid sm:grid-cols-2 gap-8 pt-10 border-t border-white/15">
          {tratos.map(([t, d]) => (
            <div key={t}>
              <dt className="font-semibold">{t}</dt>
              <dd className="mt-2 text-white/70 leading-relaxed">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Proceso;
