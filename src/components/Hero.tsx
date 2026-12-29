import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const horaActual = () => {
  const d = new Date();
  return [d.getHours(), d.getMinutes()].map((n) => String(n).padStart(2, "0"));
};

// La portada usa la hora real de quien visita la web.
const Hero = () => {
  const [[h, m], setHora] = useState(horaActual);
  const quieto = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const id = setInterval(() => setHora(horaActual()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!quieto) video.current?.play().catch(() => undefined);
  }, [quieto]);

  return (
    <header className="portada">
      <video
        ref={video}
        className="portada-video"
        src={quieto ? undefined : "/video/portada.mp4"}
        poster="/video/portada.jpg"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="portada-velo" />

      <div className="marco relative z-10 w-full pt-32 pb-14 md:pb-16">
        <h1 className="titular">
          <span className="entra block text-[clamp(1.6rem,3.4vw,3rem)] mb-1" style={{ animationDelay: "0.1s" }}>
            {h === "01" ? "Es la" : "Son las"}
          </span>
          <span className="entra reloj" style={{ animationDelay: "0.25s" }}>
            {h}<i className="dos-puntos">:</i>{m}
          </span>
          <span className="entra block text-[clamp(2.1rem,5.4vw,5rem)] leading-[1.04] mt-4 md:mt-6" style={{ animationDelay: "0.5s" }}>
            ¿Quién atiende <em className="oro">tu negocio?</em>
          </span>
        </h1>

        <div className="entra mt-8 md:mt-10 md:flex items-end justify-between gap-12" style={{ animationDelay: "0.75s" }}>
          <p className="text-lg md:text-xl leading-relaxed max-w-xl text-white/80">
            Creamos agentes de IA que responden mensajes, cogen el teléfono y agendan citas
            a cualquier hora. Tú te quedas con lo que solo tú puedes hacer: cerrar.
          </p>
          <div className="mt-8 md:mt-0 flex flex-wrap items-center gap-x-7 gap-y-4 shrink-0">
            <a href="#contacto" className="boton boton-oro">Pide tu diagnóstico gratis</a>
            <a href="#noche" className="enlace enlace-raya">Ver cómo funciona</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
