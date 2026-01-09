import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Philosophy from "@/components/Philosophy";

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-background relative">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}></div>
      </div>
      <Navbar />
      <div className="pt-40 md:pt-60 pb-20 md:pb-40 relative overflow-hidden">
        <div className="absolute left-1/2 top-0 bottom-0 anthropic-line opacity-20 hidden md:block"></div>
        <div className="container-max relative z-10">
          <div className="max-w-6xl">
            <h1 className="text-[56px] sm:text-[80px] md:text-[110px] lg:text-[130px] font-medium leading-[1] md:leading-[0.9] tracking-[-0.05em] text-foreground mb-10 md:mb-16">
              Institutional <br />
              <span className="serif-italic italic text-foreground/30">Heritage.</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-foreground/40 max-w-2xl leading-relaxed font-light">
               White Caps Capital is an independent investment firm built on deep sector expertise and intellectual rigor.
             </p>
          </div>
        </div>
      </div>

      <Philosophy />
      
      <section className="section-padding bg-background relative overflow-hidden">
          <div className="container-max">
            <div className="grid lg:grid-cols-12 gap-16 md:gap-24 lg:gap-32 mb-24 md:mb-48">
              <div className="lg:col-span-4">
                <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-10 md:mb-16 font-geist border-l-2 border-foreground/20 pl-6 py-1">The Team</h2>
                <h3 className="text-[42px] sm:text-[56px] md:text-[80px] leading-[1.1] md:leading-[1] font-medium tracking-tight">
                  A partnership <br />
                  <span className="serif-italic italic text-foreground/30">of shared vision.</span>
                </h3>
              </div>
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-24 md:gap-y-40">
                  <div className="group">
                    <div className="aspect-[4/5] bg-foreground/5 mb-8 md:mb-10 border border-foreground/5 overflow-hidden relative">
                      <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="w-full h-full bg-foreground/5 group-hover:scale-105 transition-transform duration-1000 ease-out"></div>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-medium mb-3 tracking-tight">James Whitlock</h4>
                    <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-6 md:mb-8 font-geist">Managing Partner</p>
                    <p className="text-lg md:text-xl text-foreground/40 leading-relaxed font-light group-hover:text-foreground/60 transition-colors">
                      James leads the firm's investment committee, bringing two decades of experience in private equity and growth capital.
                    </p>
                  </div>
                  <div className="group">
                    <div className="aspect-[4/5] bg-foreground/5 mb-8 md:mb-10 border border-foreground/5 overflow-hidden relative">
                      <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="w-full h-full bg-foreground/5 group-hover:scale-105 transition-transform duration-1000 ease-out"></div>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-medium mb-3 tracking-tight">Sarah Capello</h4>
                    <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-6 md:mb-8 font-geist">Operating Partner</p>
                    <p className="text-lg md:text-xl text-foreground/40 leading-relaxed font-light group-hover:text-foreground/60 transition-colors">
                      Sarah focuses on portfolio operations and value creation, previously serving as COO at several multi-billion dollar enterprises.
                    </p>
                  </div>
                  <div className="group">
                    <div className="aspect-[4/5] bg-foreground/5 mb-8 md:mb-10 border border-foreground/5 overflow-hidden relative">
                      <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="w-full h-full bg-foreground/5 group-hover:scale-105 transition-transform duration-1000 ease-out"></div>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-medium mb-3 tracking-tight">Marcus Thorne</h4>
                    <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-6 md:mb-8 font-geist">Principal</p>
                    <p className="text-lg md:text-xl text-foreground/40 leading-relaxed font-light group-hover:text-foreground/60 transition-colors">
                      Marcus specializes in technology investments and market analysis, leading the firm's research into emerging sectors.
                    </p>
                  </div>
                  <div className="group">
                    <div className="aspect-[4/5] bg-foreground/5 mb-8 md:mb-10 border border-foreground/5 overflow-hidden relative">
                      <div className="absolute inset-0 bg-foreground/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="w-full h-full bg-foreground/5 group-hover:scale-105 transition-transform duration-1000 ease-out"></div>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-medium mb-3 tracking-tight">Elena Rossi</h4>
                    <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-6 md:mb-8 font-geist">Investment Director</p>
                    <p className="text-lg md:text-xl text-foreground/40 leading-relaxed font-light group-hover:text-foreground/60 transition-colors">
                      Elena leads execution and due diligence for the consumer practice, with a background in investment banking and retail strategy.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-24 md:pt-40 border-t border-foreground/5 grid md:grid-cols-2 gap-16 md:gap-32">
              <div>
                <h2 className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-8 md:mb-12 font-geist">Our Mission</h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-[1.2] text-foreground/80 font-medium tracking-tight">
                  To provide institutional-quality investment management that empowers our partners to achieve their most ambitious goals.
                </p>
              </div>
              <div>
                <h2 className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-8 md:mb-12 font-geist">Our Values</h2>
                <p className="text-3xl md:text-4xl leading-[1.2] text-foreground/80 font-medium tracking-tight">
                  Integrity, transparency, and intellectual rigor are the cornerstones of everything we do.
                </p>
              </div>
            </div>
          </div>
        </section>
      <Footer />
    </main>
  );
}
