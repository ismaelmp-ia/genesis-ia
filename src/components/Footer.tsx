const Footer = () => (
  <footer className="border-t border-white/10">
    <div className="marco py-10 flex flex-col md:flex-row gap-3 md:gap-10 text-sm text-white/60">
      <p>© {new Date().getFullYear()} Génesis IA</p>
      <p>Igualada, Barcelona</p>
    </div>
  </footer>
);

export default Footer;
