import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Noche from "@/components/Noche";
import Servicios from "@/components/Servicios";
import Trabajos from "@/components/Trabajos";
import Proceso from "@/components/Proceso";
import FounderSection from "@/components/FounderSection";
import Faq from "@/components/Faq";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Navbar />
    <Hero />
    <main>
      <Noche />
      <Servicios />
      <Trabajos />
      <Proceso />
      <FounderSection />
      <Faq />
      <CtaSection />
    </main>
    <Footer />
  </>
);

export default Index;
