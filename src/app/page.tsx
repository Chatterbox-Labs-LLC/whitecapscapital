import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import About from "@/components/About";
import Impact from "@/components/Impact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Vision />
      <Philosophy />
      <Services />
      <About />
      <Impact />
      <Contact />
      <Footer />
    </main>
  );
}
