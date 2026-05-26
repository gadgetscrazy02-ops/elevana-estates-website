import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Properties", href: "#properties" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#why" },
  { label: "Showcase", href: "#showcase" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "py-6 bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-gold shadow-gold flex items-center justify-center font-display text-primary-foreground text-xl font-bold">
            E
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl tracking-wide">Elevana</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">Estates</div>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm uppercase tracking-widest text-foreground/80 hover:text-gold transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden lg:inline-flex glow-btn px-6 py-2.5 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium tracking-wide hover:scale-105 transition-transform"
        >
          Book a Tour
        </a>

        <button
          className="lg:hidden text-gold"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden glass-strong mt-3 mx-4 rounded-2xl p-6 animate-fade-in">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm uppercase tracking-widest py-2 hover:text-gold transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center px-6 py-3 rounded-full bg-gradient-gold text-primary-foreground text-sm font-medium"
            >
              Book a Tour
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}
