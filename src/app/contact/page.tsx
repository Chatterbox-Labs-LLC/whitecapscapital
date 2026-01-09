import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-40 md:pt-56 pb-20">
        <div className="container-max">
          <div className="max-w-5xl">
            <h1 className="text-[56px] sm:text-[80px] md:text-[110px] lg:text-[130px] font-medium leading-[1] md:leading-[0.9] tracking-[-0.05em] text-foreground mb-10 md:mb-16">
              Institutional <br />
              <span className="serif-italic italic text-foreground/30">Correspondence.</span>
            </h1>
            <p className="text-xl md:text-3xl text-foreground/60 max-w-3xl leading-relaxed font-light">
              Based in New York City. Operating globally. Contact White Caps Capital 
              to discuss strategic investment opportunities and partnerships.
            </p>
          </div>
        </div>
      </div>
      <Contact />
      <Footer />
    </main>
  );
}
