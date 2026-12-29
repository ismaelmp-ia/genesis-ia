import { useEffect, useState } from "react";
import genesisLogo from "@/assets/genesis-logo.png";

const enlaces = [
  { label: "Una noche", href: "#noche" },
  { label: "Servicios y precios", href: "#servicios" },
  { label: "Trabajos", href: "#trabajos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#faq" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled || menu ? "nav-solida" : ""}`}>
      <div className="marco flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-3">
          <img src={genesisLogo} alt="" className="h-10 w-10" />
          <span className="titular text-xl">Génesis IA</span>
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {enlaces.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="enlace text-sm">{l.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contacto" className="hidden lg:inline-flex boton boton-linea">Contactar</a>

        <button
          className="lg:hidden p-3 -mr-3 flex flex-col gap-[7px]"
          onClick={() => setMenu(!menu)}
          aria-label="Menú"
          aria-expanded={menu}
        >
          <span className={`block w-7 h-px bg-current transition-transform ${menu ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`block w-7 h-px bg-current transition-transform ${menu ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>
      </div>

      {menu && (
        <div className="lg:hidden marco pb-8 pt-2 flex flex-col">
          {enlaces.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="titular text-3xl py-3 border-b border-white/10">
              {l.label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setMenu(false)} className="boton boton-oro mt-7">Contactar</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
