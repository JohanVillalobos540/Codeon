import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Diferenciadores from "@/components/Diferenciadores";
import Portafolio from "@/components/Portafolio";
import Nosotros from "@/components/Nosotros";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Servicios />
      <Diferenciadores />
      <Portafolio />
      <Nosotros />
      <Contacto />
      <Footer />
    </>
  );
}
