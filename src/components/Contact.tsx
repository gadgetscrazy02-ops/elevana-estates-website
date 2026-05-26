import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">
                Begin Your Journey
              </div>
              <h2 className="font-display text-4xl md:text-6xl mb-6 leading-tight">
                Let's Find Your <em className="text-gradient-gold not-italic">Sanctuary</em>
              </h2>
              <p className="text-muted-foreground mb-10 max-w-md">
                Share a few details and a private advisor will reach out within
                24 hours with a curated shortlist tailored to you.
              </p>

              <ul className="space-y-5 mb-10">
                {[
                  { icon: Phone, label: "Concierge Line", value: "+91 000 000 0000" },
                  { icon: Mail, label: "Private Inquiries", value: "concierge@elevana.demo" },
                  { icon: MapPin, label: "Atelier", value: "Bandra Kurla Complex, Mumbai" },
                ].map((c) => (
                  <li key={c.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl glass flex items-center justify-center shrink-0">
                      <c.icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                        {c.label}
                      </div>
                      <div className="font-display text-lg">{c.value}</div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="glass rounded-2xl overflow-hidden h-56 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold/5" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={40} className="text-gold mx-auto mb-3 animate-float" />
                    <div className="font-display text-xl">Map Placeholder</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                      Demo Location · BKC
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 3500);
              }}
              className="glass-strong rounded-3xl p-8 md:p-10 space-y-5"
            >
              <Field label="Full Name" placeholder="Your name" />
              <Field label="Phone" placeholder="+91" type="tel" />
              <Field label="Property Budget" placeholder="e.g. ₹10 Cr – ₹25 Cr" />
              <Field label="Preferred Location" placeholder="City or neighborhood" />
              <div>
                <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your vision…"
                  className="mt-2 w-full bg-input border border-gold/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/60 transition resize-none"
                />
              </div>
              <button
                type="submit"
                className="glow-btn w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-gradient-gold text-primary-foreground font-medium tracking-wide hover:scale-[1.02] transition-transform"
              >
                {sent ? "Request Received" : "Request Private Consultation"}
                <Send size={16} />
              </button>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground text-center">
                Demo form · No data is submitted
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </label>
      <input
        {...rest}
        className="mt-2 w-full bg-input border border-gold/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/60 transition"
      />
    </div>
  );
}
