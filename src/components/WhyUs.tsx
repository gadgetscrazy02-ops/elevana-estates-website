import { ShieldCheck, Sparkles, Zap, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Luxury Listings",
    desc: "Every property is personally vetted by our acquisitions team — provenance, title, and craftsmanship guaranteed.",
  },
  {
    icon: Sparkles,
    title: "Personalized Consulting",
    desc: "A dedicated lifestyle advisor curates only what aligns with your portfolio, taste, and long-term vision.",
  },
  {
    icon: Zap,
    title: "Fast & Secure Deals",
    desc: "Concierge legal, financial, and escrow partners close transactions in days, not months — with absolute discretion.",
  },
  {
    icon: MapPin,
    title: "Exclusive Locations",
    desc: "Off-market access to the most coveted skylines, beachfronts, and gated estates across India and beyond.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="py-32 relative">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">The Elevana Standard</div>
            <h2 className="font-display text-4xl md:text-6xl">
              Why Discerning Clients <em className="text-gradient-gold not-italic">Choose Us</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="glass rounded-3xl p-8 h-full group hover:border-gold/40 hover:-translate-y-2 transition-all relative overflow-hidden">
                <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 shadow-gold group-hover:rotate-6 transition-transform">
                  <f.icon size={26} className="text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl mb-3">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                <div className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
