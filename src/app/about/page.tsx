import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-40 md:pt-56 pb-20">
        <div className="container-max">
          <div className="max-w-5xl">
            <h1 className="text-[56px] sm:text-[80px] md:text-[110px] lg:text-[130px] font-medium leading-[1] md:leading-[0.9] tracking-[-0.05em] text-foreground mb-10 md:mb-16">
              A Legacy of <br />
              <span className="serif-italic italic text-foreground/30">Disciplined Capital.</span>
            </h1>
            <p className="text-xl md:text-3xl text-foreground/60 max-w-3xl leading-relaxed font-light">
              White Caps Capital is built on a foundation of intellectual rigor,
              unwavering integrity, and a permanent horizon for value creation.
            </p>
          </div>
        </div>
      </div>
      <About />
      <Footer />
    </main>
  );
}
