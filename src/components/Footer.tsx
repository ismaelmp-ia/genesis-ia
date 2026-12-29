import { Phone } from "lucide-react";
import genesisLogo from "@/assets/genesis-logo.png";

const Footer = () => (
  <footer className="py-12 px-4" style={{ borderTop: "1px solid rgba(226, 179, 60, 0.2)" }}>
    <div className="container mx-auto text-center">
      <img src={genesisLogo} alt="Génesis IA" className="h-14 w-14 mx-auto mb-4" />
      <p className="text-sm mb-6" style={{ color: "#A3A3A3" }}>
        Inteligencia artificial para negocios que quieren crecer.
      </p>
      <p className="text-xs" style={{ color: "#A3A3A3" }}>
        © {new Date().getFullYear()} Génesis IA. Todos los derechos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
