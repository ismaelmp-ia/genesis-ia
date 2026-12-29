import fotoIsmael from "@/assets/foto-ismael.jpg";
import Reveal from "./Reveal";

const FounderSection = () => (
  <section className="papel">
    <div className="marco py-24 md:py-36 grid lg:grid-cols-12 gap-12 lg:gap-8 items-end">
      <Reveal className="lg:col-span-5">
        <img src={fotoIsmael} alt="Ismael Muñoz, fundador de Génesis IA" loading="lazy" className="w-full max-w-[460px]" />
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7 lg:pl-10">
        <h2 className="titular text-3xl md:text-5xl leading-[1.15]">
          Hablas conmigo desde el diagnóstico hasta que <em>está funcionando.</em>
        </h2>
        <p className="mt-8 text-lg leading-relaxed max-w-xl text-[#3D3D3D]">
          Empecé en marketing y ventas online en 2018. En el último año me especialicé en inteligencia
          artificial, automatización, desarrollo web y vídeo. Fundé Génesis para que un negocio
          pequeño pueda atender como uno grande.
        </p>
        <p className="mt-8 font-semibold">Ismael Muñoz</p>
        <p className="text-[#6B6B6B]">Fundador de Génesis IA. Igualada, Barcelona</p>
      </Reveal>
    </div>
  </section>
);

export default FounderSection;
