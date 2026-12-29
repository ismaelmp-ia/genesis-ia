import Reveal from "./Reveal";

// Precios: agente y chatbot salen de FORJA (negocio.md); ListaPro, de PLANES en
// cuentas.py y del README de Express. Si cambian allí, se cambian aquí, en las
// páginas legales y en el chatbot.
type Oferta = { titulo?: string; estado?: string; precios: [string, string][]; pago: string; mas?: { texto: string; href: string } };
type Servicio = { nombre: string; texto: string; para: string; ver?: boolean; contacto: string; ofertas: Oferta[] };

const pagoAgentes =
  "La instalación se paga en dos mitades: una al empezar y otra cuando está entregado y funcionando. Después empieza la cuota mensual, sin permanencia: se cancela avisando con un mes de antelación. Si no hemos empezado, te devolvemos todo; una vez empezado, la primera mitad no se devuelve.";

const servicios: Servicio[] = [
  {
    nombre: "Agente de voz",
    texto: "Contesta las llamadas que entran con voz natural, filtra quién va en serio, agenda la cita y te deja anotado lo que necesita a una persona.",
    para: "Si se te escapan llamadas",
    contacto: "Quiero el agente de voz",
    ofertas: [
      {
        precios: [["2.200 €", "+ IVA, instalación"], ["280 €", "+ IVA al mes"], ["0,35 €", "+ IVA por minuto hablado"]],
        pago: pagoAgentes,
      },
    ],
  },
  {
    nombre: "Chatbot 24/7",
    texto: "Atiende WhatsApp, Instagram, Messenger, Telegram y tu web a la vez. Resuelve dudas con tu información real, da precios y agenda citas.",
    para: "Si contestas tarde o siempre lo mismo",
    contacto: "Quiero el chatbot",
    ofertas: [{ precios: [["2.800 €", "+ IVA, instalación"], ["197 €", "+ IVA al mes"]], pago: pagoAgentes }],
  },
  {
    nombre: "ListaPro",
    texto: "Subes los datos y las fotos de una propiedad y salen el anuncio, la ficha en PDF, la imagen para Instagram y un reel vertical.",
    para: "Si publicar cada piso te lleva la tarde",
    ver: true,
    contacto: "Avísame cuando esté disponible",
    ofertas: [
      {
        titulo: "ListaPro Express",
        estado: "Disponible muy pronto",
        precios: [["29 €", "+ IVA, pago único"]],
        pago: "Sin suscripción. Acceso de por vida a la versión actual, en dos dispositivos. Si no funciona en Chrome o Safari actualizados y no lo resolvemos, te devolvemos el importe: tienes 14 días para avisarnos.",
        mas: { texto: "Conocer ListaPro Express", href: "https://express.iamasterpro.com" },
      },
      {
        titulo: "ListaPro por suscripción, con IA",
        estado: "Próximamente",
        precios: [["49 €", "+ IVA al mes, 15 propiedades y 15 vídeos"], ["79 €", "+ IVA al mes, 30 propiedades y 30 vídeos"]],
        pago: "Se paga por adelantado y se cancela cuando quieras: sigue activa hasta el final del periodo ya pagado, que no se devuelve.",
      },
    ],
  },
  {
    nombre: "Render 3D",
    texto: "Convertimos el plano de una propiedad en un recorrido en vídeo, con muebles, luz y cada habitación, para enseñarla antes de que exista.",
    para: "Si vendes sobre plano o el inmueble está vacío",
    ver: true,
    contacto: "Quiero un render 3D",
    ofertas: [{ precios: [["1.200 €", "+ IVA por vivienda, pago único"]], pago: "Incluye un vídeo de hasta 60 segundos, su versión vertical y dos rondas de cambios. Se paga la mitad al empezar y la otra mitad al entregarlo. Si no hemos empezado, te devolvemos todo; una vez empezado, la primera mitad no se devuelve." }],
  },
];

const Servicios = () => (
  <section id="servicios" className="papel">
    <div className="marco py-24 md:py-36">
      <Reveal>
        <h2 className="titular titulo">Dos para cualquier negocio. <em>Dos para inmobiliarias.</em></h2>
      </Reveal>
      <ul className="mt-14 md:mt-24">
        {servicios.map((s) => (
          <li key={s.nombre} className="servicio">
            <h3 className="titular text-4xl md:text-6xl lg:col-span-6">{s.nombre}</h3>
            <div className="lg:col-span-6">
              <p className="text-lg leading-relaxed">{s.texto}</p>
              <p className="mt-3 text-[#6B6B6B]">{s.para}</p>
              {s.ver && (
                <a href="#trabajos" className="enlace-papel mt-2">
                  Ver un ejemplo de {s.nombre}
                </a>
              )}
              {s.ofertas.map((o) => (
                <div key={o.titulo ?? s.nombre} className="oferta">
                  {o.titulo && (
                    <p className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <span className="font-semibold">{o.titulo}</span>
                      {o.estado && <span className="text-[#8F6A10] font-semibold">{o.estado}</span>}
                    </p>
                  )}
                  <ul className="flex flex-wrap gap-x-10 gap-y-5">
                    {o.precios.map(([cifra, detalle]) => (
                      <li key={cifra} className="max-w-[13rem]">
                        <span className="titular block text-3xl md:text-4xl">{cifra}</span>
                        {detalle && <span className="block mt-1 leading-snug">{detalle}</span>}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[#555] leading-relaxed">{o.pago}</p>
                  {o.mas && <a href={o.mas.href} className="enlace-papel mt-2">{o.mas.texto}</a>}
                </div>
              ))}
              <a href="#contacto" className="boton boton-tinta mt-8">{s.contacto}</a>
            </div>
          </li>
        ))}
      </ul>
      <p className="border-t border-[#0A0A0A] pt-8 text-[#555] leading-relaxed max-w-2xl">
        Precios en euros, sin IVA. Las condiciones completas están en{" "}
        <a href="/terminos.html" className="underline underline-offset-4 text-[#0A0A0A]">términos</a> y en{" "}
        <a href="/reembolsos.html" className="underline underline-offset-4 text-[#0A0A0A]">cancelación y reembolsos</a>.
      </p>
    </div>
  </section>
);

export default Servicios;
