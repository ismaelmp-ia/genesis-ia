import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  ["¿Necesito conocimientos técnicos?", "No. Lo montamos y lo conectamos a tus canales. Tú solo lo usas."],
  ["¿Cuánto tarda en estar listo?", "El agente de voz y el chatbot, en principio, dos semanas desde que arranca el proyecto. El plazo de un render depende de la propiedad y te lo decimos antes de empezar."],
  ["¿Funciona para mi negocio?", "Si recibes consultas por mensaje o por teléfono, lo más probable es que sí. En el diagnóstico lo miramos con tu caso concreto y, si no te conviene, te lo decimos."],
  ["¿Y si el agente no sabe algo?", "Se prepara con la información que tú nos das. Lo que necesita a una persona te lo deja anotado para que respondas tú."],
  ["¿Cómo se paga?", "El agente de voz y el chatbot tienen una instalación, que se paga en dos mitades, y una cuota mensual de mantenimiento. ListaPro Express será un pago único y ListaPro con IA, una suscripción. El render 3D es un pago único, mitad al empezar y mitad al entregarlo. Aceptamos tarjeta, transferencia, Bizum y criptomonedas."],
  ["¿Y si quiero dejarlo?", "La cuota del agente de voz y del chatbot se cancela avisando con un mes de antelación. No hay permanencia. La instalación se devuelve entera si no hemos empezado; una vez empezado el trabajo, la primera mitad no se devuelve. Tienes el detalle de cada servicio en la página de cancelación y reembolsos, al pie de la web."],
];

const Faq = () => (
  <section id="faq" className="marco py-24 md:py-36 grid lg:grid-cols-12 gap-12 lg:gap-8">
    <Reveal className="lg:col-span-5">
      <h2 className="titular titulo">Antes de que preguntes</h2>
    </Reveal>
    <Accordion type="single" collapsible className="lg:col-span-7">
      {faqs.map(([q, a], i) => (
        <AccordionItem key={q} value={`faq-${i}`} className="border-white/15">
          <AccordionTrigger className="titular text-left text-xl md:text-2xl py-6 hover:no-underline hover:text-primary">
            {q}
          </AccordionTrigger>
          <AccordionContent className="text-lg leading-relaxed text-white/70 pb-7 max-w-xl">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);

export default Faq;
