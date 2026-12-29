import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center grid-pattern overflow-hidden">
      {/* Glow orbs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: "rgba(226, 179, 60, 0.07)" }} />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full blur-[130px] pointer-events-none" style={{ background: "rgba(226, 179, 60, 0.05)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none" style={{ background: "rgba(226, 179, 60, 0.04)" }} />

      <div className="container mx-auto px-4 text-center relative z-10 pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-medium uppercase tracking-widest"
          style={{
            background: "rgba(226, 179, 60, 0.1)",
            border: "1px solid rgba(226, 179, 60, 0.3)",
            color: "#E2B33C",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Agencia de IA
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-[800] leading-[1.1] mb-6 max-w-5xl mx-auto"
          style={{ letterSpacing: "-0.02em", color: "#F5F5F5" }}
        >
          Implementamos IA en tu negocio para que{" "}
          <span className="gradient-text">vendas más, trabajes menos.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#A3A3A3" }}
        >
          Somos una agencia especializada en inteligencia artificial y marketing digital.
          Automatizamos tus procesos de captación y ventas para que tu empresa escale sin contratar más personal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          {/* Primary CTA — único botón dominante */}
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wide text-sm px-10 rounded-md gap-2 hover:shadow-[0_0_30px_rgba(226,179,60,0.4)] transition-all"
          >
            <a href="#contacto">Agenda tu diagnóstico gratis →</a>
          </Button>

          {/* Secundario: link de texto, sin competir con el CTA */}
          <a
            href="#servicios"
            className="text-sm transition-colors"
            style={{ color: "#8A8A8A", textDecoration: "underline", textUnderlineOffset: "4px" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#A3A3A3")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8A8A8A")}
          >
            Ver qué hacemos
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
