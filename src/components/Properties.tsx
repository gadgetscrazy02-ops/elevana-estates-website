import { MapPin, Maximize2, ArrowUpRight } from "lucide-react";
import skyaura from "@/assets/prop-skyaura.jpg";
import horizon from "@/assets/prop-horizon.jpg";
import imperial from "@/assets/prop-imperial.jpg";
import ocean from "@/assets/prop-ocean.jpg";
import { Reveal } from "./Reveal";

const properties = [
  {
    name: "SkyAura Residences",
    location: "Bandra West, Mumbai",
    price: "₹18.5 Cr",
    area: "4,200 sq.ft",
    tags: ["Penthouse", "Smart Home"],
    img: skyaura,
  },
  {
    name: "The Grand Horizon",
    location: "Whitefield, Bengaluru",
    price: "₹12.9 Cr",
    area: "6,800 sq.ft",
    tags: ["Private Villa", "Infinity Pool"],
    img: horizon,
  },
  {
    name: "Imperial Heights",
    location: "Cyber City, Gurugram",
    price: "₹22.0 Cr",
    area: "5,400 sq.ft",
    tags: ["Sky Lounge", "Concierge"],
    img: imperial,
  },
  {
    name: "Ocean Crest Villas",
    location: "Candolim, Goa",
    price: "₹9.7 Cr",
    area: "3,900 sq.ft",
    tags: ["Sea View", "Beachfront"],
    img: ocean,
  },
];

export function Properties() {
  return (
    <section id="properties" className="py-32 relative">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">
                Featured Portfolio
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-tight">
                Signature <em className="text-gradient-gold not-italic">Residences</em>
                <br />
                Curated for the Few
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              A handpicked selection of architectural masterpieces — each property
              chosen for its provenance, location, and uncompromising craft.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {properties.map((p, idx) => (
            <Reveal key={p.name} delay={idx * 100}>
              <article className="tilt-card group glass rounded-3xl overflow-hidden relative">
                <div className="relative h-72 md:h-80 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full glass-strong text-gold-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-strong flex items-center justify-center text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="font-display text-2xl md:text-3xl mb-2">{p.name}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-5">
                    <MapPin size={14} className="text-gold" />
                    {p.location}
                  </div>
                  <div className="flex items-center justify-between pt-5 border-t border-gold/15">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        Starting
                      </div>
                      <div className="font-display text-2xl text-gradient-gold">{p.price}</div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Maximize2 size={14} className="text-gold" />
                      {p.area}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
