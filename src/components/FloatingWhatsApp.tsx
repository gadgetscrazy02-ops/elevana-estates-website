import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="#contact"
      aria-label="Chat with concierge"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-gold/40 animate-pulse-glow" />
      <span className="relative w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform">
        <MessageCircle size={24} className="text-primary-foreground" />
      </span>
    </a>
  );
}
