import { Instagram, Twitter, Linkedin, Facebook, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/10 pt-20 pb-10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-gold shadow-gold flex items-center justify-center font-display text-primary-foreground text-xl font-bold">
                E
              </div>
              <div className="leading-tight">
                <div className="font-display text-xl">Elevana</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">Estates</div>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md mb-6 text-sm leading-relaxed">
              A private real estate atelier curating extraordinary residences for
              discerning collectors of life's finest addresses.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Linkedin, Facebook].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-gold/50 hover:text-gold transition-all"
                >
                  <I size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Discover</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {["Properties", "Experience", "About", "Showcase", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:text-gold transition">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-5">Newsletter</div>
            <p className="text-sm text-muted-foreground mb-4">
              Private listings, first.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center glass rounded-full pl-4 pr-1 py-1">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center hover:scale-105 transition"
              >
                <ArrowRight size={14} className="text-primary-foreground" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gold/10 flex flex-col md:flex-row gap-4 items-center justify-between text-xs text-muted-foreground">
          <div>© 2026 Elevana Estates · Demo Luxury Real Estate Website</div>
          <div className="flex gap-6 uppercase tracking-widest">
            <a href="#" className="hover:text-gold transition">Privacy</a>
            <a href="#" className="hover:text-gold transition">Terms</a>
            <a href="#" className="hover:text-gold transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
