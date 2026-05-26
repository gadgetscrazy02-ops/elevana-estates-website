import { useEffect, useRef, useState } from "react";
import { Users, Building2, Globe2, Award } from "lucide-react";
import { Reveal } from "./Reveal";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Happy Clients" },
  { icon: Building2, value: 120, suffix: "+", label: "Premium Properties" },
  { icon: Globe2, value: 15, suffix: "+", label: "Cities Covered" },
  { icon: Award, value: 7, suffix: "+", label: "Years of Excellence" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1800;
        const step = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setN(Math.floor(p * to));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">By the Numbers</div>
            <h2 className="font-display text-4xl md:text-6xl">
              A Legacy of <em className="text-gradient-gold not-italic">Trust</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120}>
              <div className="glass rounded-3xl p-8 text-center group hover:border-gold/40 transition-all relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gold/5 group-hover:bg-gold/15 transition-colors" />
                <div className="relative">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 shadow-gold animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                    <s.icon size={26} className="text-primary-foreground" />
                  </div>
                  <div className="font-display text-5xl md:text-6xl text-gradient-gold mb-2">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
