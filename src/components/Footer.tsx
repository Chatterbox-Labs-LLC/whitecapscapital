import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-foreground/5 pt-24 md:pt-40 pb-12 md:pb-20 overflow-hidden">
      <div className="container-max">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 mb-24 md:mb-40">
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-4 mb-8 md:mb-12 group">
              <Logo className="w-6 h-6 md:w-8 md:h-8 text-foreground" />
              <div className="flex flex-col">
                <span className="text-[14px] md:text-[16px] font-medium tracking-[0.2em] uppercase font-geist leading-none">White Caps</span>
                <span className="text-[8px] md:text-[9px] font-bold tracking-[0.4em] uppercase font-geist text-foreground/30 leading-none mt-1">Capital Partners</span>
              </div>
            </Link>
            <p className="text-foreground/40 text-lg md:text-xl leading-relaxed max-w-sm font-light mb-8 md:mb-12">
              Investing in fundamental value across technology and consumer sectors. We partner with architects of the future.
            </p>
            <div className="flex gap-6 md:gap-8">
              <Link href="#" className="font-geist text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/30 hover:text-foreground transition-colors">LinkedIn</Link>
              <Link href="#" className="font-geist text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/30 hover:text-foreground transition-colors">Twitter</Link>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="font-geist font-bold text-foreground mb-6 md:mb-10 uppercase text-[10px] md:text-[11px] tracking-[0.4em] text-foreground/20">Firm</h4>
            <ul className="space-y-4 md:space-y-6 text-[15px] md:text-lg font-medium">
              <li><Link href="/about" className="text-foreground/60 hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/company" className="text-foreground/60 hover:text-foreground transition-colors">Company</Link></li>
              <li><Link href="/investments" className="text-foreground/60 hover:text-foreground transition-colors">Investments</Link></li>
              <li><Link href="/contact" className="text-foreground/60 hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-geist font-bold text-foreground mb-6 md:mb-10 uppercase text-[10px] md:text-[11px] tracking-[0.4em] text-foreground/20">Resources</h4>
            <ul className="space-y-4 md:space-y-6 text-[15px] md:text-lg font-medium">
              <li><Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">Insights</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">Newsroom</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">Portfolio</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-geist font-bold text-foreground mb-6 md:mb-10 uppercase text-[10px] md:text-[11px] tracking-[0.4em] text-foreground/20">Legal</h4>
            <ul className="space-y-4 md:space-y-6 text-[15px] md:text-lg font-medium">
              <li><Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-foreground/60 hover:text-foreground transition-colors">Disclosures</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 md:pt-16 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
          <div className="font-geist text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-foreground/20">
            © {currentYear} White Caps Capital. All rights reserved.
          </div>
          <div className="max-w-md text-[11px] md:text-[12px] text-foreground/30 font-light leading-relaxed italic">
            White Caps Capital is a private investment firm. This website is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any security.
          </div>
        </div>
      </div>
    </footer>
  );
}
