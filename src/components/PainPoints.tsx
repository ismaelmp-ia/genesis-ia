import { motion } from "framer-motion";
import { DollarSign, RefreshCw, TrendingDown } from "lucide-react";

const pains = [
  {
    icon: DollarSign,
    title: "Pierdes clientes por no responder a tiempo",
    desc: "Tu equipo no da abasto y los leads se enfrían antes de que puedas atenderlos.",
  },
  {
    icon: RefreshCw,
    title: "Tareas repetitivas que consumen horas de tu día",
    desc: "Seguimiento manual, respuestas básicas, reportes… todo te roba tiempo que podrías usar para cerrar ventas.",
  },
  {
    icon: TrendingDown,
    title: "Inviertes en publicidad pero los resultados no escalan",
    desc: "Sin un sistema de automatización detrás, el tráfico que compras no convierte.",
  },
];

const PainPoints = () => (
  <section className="py-24 px-4">
    <div className="container mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-center mb-16"
      >
        ¿Te identificas?
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-6">
        {pains.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass-card glass-card-hover rounded-xl p-8 transition-all duration-300"
          >
            <p.icon className="w-10 h-10 mb-4" style={{ color: "#E2B33C" }} />
            <h3 className="text-lg font-semibold mb-3" style={{ color: "#F5F5F5" }}>{p.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PainPoints;
