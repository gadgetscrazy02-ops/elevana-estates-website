import { useEffect, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    name: "Arjun Mehta",
    role: "Managing Director, Mehta Capital",
    initials: "AM",
    quote:
      "Elevana didn't sell me a property — they curated an investment that reshaped my portfolio. The discretion and detail were on par with private banking.",
  },
  {
    name: "Rohan Kapoor",
    role: "Founder, Kapoor Ventures",
    initials: "RK",
    quote:
      "From the first private viewing to the keys in hand, every touchpoint was cinematic. Truly the standard others should aspire to.",
  },
  {
    name: "Neha Sharma",
    role: "Creative Director, Atelier Sharma",
    initials: "NS",
    quote:
      "They understood the aesthetic I wanted before I could articulate it. My home in Goa is more than a residence — it is a statement.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, []);

  const t = items[i];

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Client Voices</div>
            <h2 className="font-display text-4xl md:text-6xl">
              Stories of <em className="text-gradient-gold not-italic">Distinction</em>
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative max-w-4xl mx-auto">
            <div className="glass-strong rounded-3xl p-10 md:p-16 relative overflow-hidden">
              <Quote className="absolute top-8 right-8 text-gold/15" size={120} />
              <div key={i} className="animate-fade-in">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={16} className="text-gold" fill="currentColor" />
                  ))}
                </div>
                <p className="font-display text-2xl md:text-4xl leading-snug mb-10 text-foreground/95">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center font-display text-xl text-primary-foreground shadow-gold">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-display text-xl">{t.name}</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setI((p) => (p - 1 + items.length) % items.length)}
                className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-gold/50 transition"
                aria-label="Previous"
              >
                <ChevronLeft size={18} className="text-gold" />
              </button>
              <div className="flex gap-2">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setI(idx)}
                    aria-label={`Go to testimonial ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === i ? "w-10 bg-gradient-gold" : "w-2 bg-gold/30"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setI((p) => (p + 1) % items.length)}
                className="w-11 h-11 rounded-full glass flex items-center justify-center hover:border-gold/50 transition"
                aria-label="Next"
              >
                <ChevronRight size={18} className="text-gold" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
