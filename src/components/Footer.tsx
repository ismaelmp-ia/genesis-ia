import { CORREO, HORARIO, TELEFONO, TELEFONO_ENLACE } from "@/lib/contacto";

const legales = [
  ["Aviso legal", "/aviso-legal.html"],
  ["Privacidad", "/privacidad.html"],
  ["Términos", "/terminos.html"],
  ["Cancelación y reembolsos", "/reembolsos.html"],
];

const Footer = () => (
  <footer className="border-t border-white/10">
    <div className="marco py-12 grid gap-10 md:grid-cols-3 text-sm text-white/70">
      <div>
        <p className="titular text-xl text-white">Génesis IA</p>
        <p className="mt-2">Igualada, Barcelona</p>
      </div>
      <address className="not-italic flex flex-col items-start">
        <a href={`tel:${TELEFONO_ENLACE}`} className="enlace py-2">{TELEFONO}</a>
        <a href={`mailto:${CORREO}`} className="enlace py-2">{CORREO}</a>
        <span className="py-2">{HORARIO}</span>
      </address>
      <nav aria-label="Páginas legales" className="flex flex-col items-start">
        {legales.map(([t, h]) => (
          <a key={h} href={h} className="enlace py-2">{t}</a>
        ))}
      </nav>
      <p className="md:col-span-3">© {new Date().getFullYear()} Génesis IA</p>
    </div>
  </footer>
);

export default Footer;
