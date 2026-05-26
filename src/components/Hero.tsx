import { ArrowRight, ChevronDown, Play } from "lucide-react";
import heroImg from "@/assets/hero-villa.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury villa with infinity pool overlooking glowing city skyline"
          className="w-full h-full object-cover scale-105"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
      </div>

      {/* Particle dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold/50"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animation: `drift ${14 + (i % 10)}s linear ${i * 0.3}s infinite`,
              boxShadow: "0 0 8px var(--gold)",
            }}
          />
        ))}
      </div>

      {/* Rotating 3D ring decoration */}
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none">
        <div className="relative w-[640px] h-[640px] animate-spin-slow">
          <div className="absolute inset-0 rounded-full border border-gold/20" />
          <div className="absolute inset-10 rounded-full border border-gold/10" />
          <div className="absolute inset-24 rounded-full border-2 border-dashed border-gold/15" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold shadow-glow" />
          <div className="absolute bottom-10 right-10 w-2 h-2 rounded-full bg-gold/70" />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 glass px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse-glow" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold-soft">
              Now Showcasing • Winter Collection 2026
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6 animate-fade-in">
            Experience <em className="text-gradient-gold not-italic">Luxury</em>
            <br />
            Living Beyond
            <br />
            Imagination
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl animate-fade-in">
            Premium Properties <span className="text-gold">•</span> Smart Investments{" "}
            <span className="text-gold">•</span> Elite Lifestyle
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in">
            <a
              href="#properties"
              className="glow-btn group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium tracking-wide hover:scale-[1.03] transition-transform"
            >
              Explore Properties
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass text-foreground font-medium tracking-wide hover:border-gold/40 transition-colors"
            >
              <Play size={16} className="text-gold" />
              Schedule Private Tour
            </a>
          </div>

          {/* Floating glass stat cards */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl">
            {[
              { v: "₹2.4B+", l: "Sales Volume" },
              { v: "98%", l: "Client Retention" },
              { v: "A+", l: "Trust Rating" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-4 animate-float" style={{ animationDelay: `${Math.random()}s` }}>
                <div className="font-display text-2xl text-gradient-gold">{s.v}</div>
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/70">
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <div className="w-5 h-9 rounded-full border border-gold/40 flex justify-center pt-2">
          <span className="w-1 h-2 rounded-full bg-gold animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
