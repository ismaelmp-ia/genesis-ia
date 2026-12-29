import { useState } from "react";
import Reveal from "./Reveal";

const Pieza = ({ src, poster, titulo, formato }: { src: string; poster: string; titulo: string; formato: string }) => {
  const [activo, setActivo] = useState(false);
  return (
    <div className={`pieza ${formato}`}>
      {activo ? (
        <video src={src} poster={poster} controls autoPlay playsInline className="w-full h-full object-cover" />
      ) : (
        <button onClick={() => setActivo(true)} className="pieza-boton" aria-label={`Reproducir: ${titulo}`}>
          <img src={poster} alt="" loading="lazy" />
          <span className="pieza-play">Reproducir</span>
        </button>
      )}
    </div>
  );
};

const Trabajos = () => (
  <section id="trabajos" className="marco py-24 md:py-40">
    <Reveal>
      <h2 className="titular titulo max-w-4xl">No te lo contamos. <em className="oro">Dale al play.</em></h2>
      <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed">
        Demostraciones propias para el sector inmobiliario. Las propiedades y los datos que aparecen son inventados.
      </p>
    </Reveal>

    <div className="mt-14 md:mt-24 grid lg:grid-cols-12 gap-x-8 gap-y-16 items-start">
      <Reveal className="lg:col-span-8">
        <Pieza src="/video/casa.mp4" poster="/video/casa.jpg" titulo="Recorrido 3D de una casa" formato="aspect-video" />
        <h3 className="titular text-3xl md:text-4xl mt-6">Una casa que aún no existe</h3>
        <p className="mt-3 text-white/70 leading-relaxed max-w-lg">
          De un plano en papel a un recorrido en vídeo por cada habitación. Para enseñar una propiedad antes de construirla.
        </p>
      </Reveal>
      <Reveal delay={0.15} className="lg:col-span-4 lg:mt-40">
        <Pieza src="/video/listapro.mp4" poster="/video/listapro.jpg" titulo="Reel creado con ListaPro" formato="aspect-[9/16] max-w-[360px]" />
        <h3 className="titular text-3xl md:text-4xl mt-6">ListaPro</h3>
        <p className="mt-3 text-white/70 leading-relaxed max-w-sm">
          Nuestra herramienta para agentes inmobiliarios: subes las fotos de un piso y salen el anuncio, la ficha y este reel.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Trabajos;
