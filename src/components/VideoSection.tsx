import { motion } from "framer-motion";

const VideoSection = () => (
  <section className="py-24 px-4">
    <div className="container mx-auto max-w-4xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "#E2B33C" }}>
          EN ACCIÓN
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#F5F5F5" }}>
          Tecnología real, resultados reales
        </h2>
        <p className="text-lg mb-10" style={{ color: "#A3A3A3" }}>
          Descubre cómo Génesis transforma negocios con inteligencia artificial
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="rounded-xl overflow-hidden mx-auto w-full max-w-[360px]"
        style={{
          border: "1px solid rgba(226, 179, 60, 0.3)",
          boxShadow: "0 0 40px rgba(226, 179, 60, 0.12)",
        }}
      >
        <iframe
          className="w-full aspect-[9/16] bg-black"
          src="https://www.youtube.com/embed/Id-vf8S_lDc"
          title="Génesis en acción"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </motion.div>
    </div>
  </section>
);

export default VideoSection;
