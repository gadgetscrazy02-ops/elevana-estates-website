import { Play } from "lucide-react";
import showcase from "@/assets/showcase.jpg";
import { Reveal } from "./Reveal";

export function Showcase() {
  return (
    <section id="showcase" className="py-32 relative">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Virtual Experience</div>
            <h2 className="font-display text-4xl md:text-6xl">
              Take a Virtual Tour of <em className="text-gradient-gold not-italic">Elite Living</em>
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative rounded-[2rem] overflow-hidden glass shadow-card group">
            <img
              src={showcase}
              alt="Cinematic luxury penthouse interior"
              loading="lazy"
              width={1920}
              height={1080}
              className="w-full h-[60vh] md:h-[75vh] object-cover transition-transform duration-[1.4s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

            {/* Floating light orbs */}
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-gold/20 blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-gold/15 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

            <button
              aria-label="Play virtual tour"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="relative">
                <span className="absolute inset-0 rounded-full bg-gold/30 animate-pulse-glow scale-150" />
                <span className="relative w-24 h-24 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform">
                  <Play size={32} className="text-primary-foreground translate-x-1" fill="currentColor" />
                </span>
              </span>
            </button>

            <div className="absolute bottom-8 left-8 right-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Featured Walkthrough</div>
                <h3 className="font-display text-3xl md:text-4xl">SkyAura Penthouse · Floor 47</h3>
              </div>
              <div className="glass-strong rounded-full px-5 py-2 text-xs uppercase tracking-widest text-gold-soft">
                4K · 3D Tour · 6 min
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
