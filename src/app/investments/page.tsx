import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";

export default function Investments() {
  const investments = [
    {
      sector: "Technology",
      description: "Focused on B2B SaaS, infrastructure, and frontier tech that solves complex industrial problems with elegant software solutions.",
      approach: "Series A to Growth"
    },
    {
      sector: "Consumer",
      description: "Investing in brands that define new categories or disrupt legacy ones through superior product, community, and experience.",
      approach: "Direct Equity"
    }
  ];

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
              Strategic <br />
              <span className="serif-italic italic text-foreground/30">Allocation.</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-foreground/40 max-w-2xl leading-relaxed font-light">
              We deploy strategic capital into market-defining assets within the technology and consumer sectors.
            </p>
          </div>
        </div>
      </div>

      <div className="container-max py-24 md:py-40">
        <div className="mb-32 md:mb-60">
          <h2 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/30 mb-12 md:mb-20 font-geist border-l-2 border-foreground/20 pl-6 py-1">Featured Asset</h2>
          <div className="grid lg:grid-cols-12 gap-16 md:gap-24 lg:gap-32 items-center">
            <div className="lg:col-span-7 aspect-[16/10] bg-foreground/5 flex items-center justify-center border border-foreground/5 group overflow-hidden relative">
              <div className="absolute inset-0 bg-foreground/[0.02] group-hover:bg-transparent transition-colors duration-1000"></div>
              <div className="text-center group-hover:scale-105 transition-transform duration-1000 ease-out z-10">
                <span className="text-[60px] md:text-[100px] lg:text-[140px] font-bold tracking-tighter text-foreground/5 uppercase select-none">Chatterbox</span>
                <p className="font-geist text-[10px] md:text-[12px] font-bold uppercase tracking-[0.6em] text-foreground/20 mt-4">Enterprise Communication</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/40 mb-8 md:mb-10 font-geist">Platform Development</p>
              <h3 className="text-[42px] sm:text-[52px] md:text-[72px] leading-[1.1] md:leading-[1] mb-8 md:mb-12 font-medium tracking-tight">Chatterbox <br /><span className="serif-italic italic text-foreground/30">Teams</span></h3>
              <p className="text-xl md:text-2xl text-foreground/40 leading-relaxed mb-12 md:mb-16 font-light">
                Our flagship platform investment. Chatterbox Teams provides mission-critical communication infrastructure for global enterprise operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 items-start sm:items-center text-[11px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-foreground">
                <div className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  <span className="opacity-40 font-geist">Investment Status</span>
                </div>
                <span className="font-geist">Active Portfolio</span>
              </div>
            </div>
          </div>
        </div>

        <div className="section-divider mb-24 md:mb-40"></div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
            {investments.map((inv, i) => (
              <div key={i} className="group border-l border-foreground/5 pl-8 md:pl-12 py-6 md:py-8 hover:border-foreground/20 transition-all duration-500">
                <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] text-foreground/20 mb-6 md:mb-8 font-geist">{inv.approach}</p>
                <h2 className="text-[36px] md:text-[48px] lg:text-[64px] leading-[1.1] md:leading-[1] mb-6 md:mb-8 font-medium tracking-tight group-hover:translate-x-1 transition-transform duration-500">{inv.sector}</h2>
                <p className="text-lg md:text-xl text-foreground/40 leading-relaxed mb-8 md:mb-10 max-w-md font-light group-hover:text-foreground/60 transition-colors duration-500">
                  {inv.description}
                </p>
                <div className="w-12 h-px bg-foreground/10 group-hover:w-20 group-hover:bg-foreground/30 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      
      <Services />
      <Footer />
    </main>
  );
}
