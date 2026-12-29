import genesisLogo from "@/assets/genesis-logo-grande.webp";
import { abrirChat, CORREO, TELEFONO, TELEFONO_ENLACE } from "@/lib/contacto";
import Reveal from "./Reveal";

const CtaSection = () => (
  <section id="contacto" className="contacto">
    <img src={genesisLogo} alt="" loading="lazy" className="contacto-disco" />
    <div className="marco relative z-10 py-28 md:py-48">
      <Reveal>
        <h2 className="titular text-[clamp(2.8rem,7.5vw,7rem)] leading-[1] max-w-4xl">
          Escríbenos ahora. <em className="oro">Aunque sea tarde.</em>
        </h2>
        <p className="mt-8 text-lg md:text-xl text-white/75 max-w-lg leading-relaxed">
          Te contesta un agente como el que montaríamos para ti. Pruébalo y cuéntale qué quieres resolver.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <button onClick={abrirChat} className="boton boton-oro">Hablar con el agente</button>
          <a href={`tel:${TELEFONO_ENLACE}`} className="enlace enlace-raya">{TELEFONO}</a>
          <a href={`mailto:${CORREO}`} className="enlace enlace-raya">{CORREO}</a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CtaSection;
