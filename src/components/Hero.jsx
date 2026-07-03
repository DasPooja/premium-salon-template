import { useMemo } from "react";
import { brand, whatsappBookingUrl } from "../data/salonData";
import { FaWhatsapp } from "react-icons/fa6";

export default function Hero() {
  const particles = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 6 + 2,
        blur: Math.random() * 2,
        duration: Math.random() * 8 + 8,
        delay: Math.random() * 8,
      })),
    []
  );

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ perspective: "1000px"}}
      >
        {particles.map((p) => (
          <span
            key={p.id}
            className="gold-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              filter: `blur(${p.blur}px)`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
      {/* Ambient hair-strand line art, subtle, decorative only */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07]"
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path d="M100,0 C150,200 50,300 120,500 C180,650 100,700 150,800" stroke="#B8934A" strokeWidth="1.5" fill="none" />
        <path d="M300,0 C350,150 250,350 320,500 C380,650 300,700 350,800" stroke="#B8934A" strokeWidth="1" fill="none" />
        <path d="M600,0 C650,200 550,300 620,500 C680,650 600,700 650,800" stroke="#B8934A" strokeWidth="1.5" fill="none" />
        <path d="M750,0 C800,150 700,350 770,500 C830,650 750,700 800,800" stroke="#B8934A" strokeWidth="1" fill="none" />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Gold ring emblem — echoes the salon's real circular logo mark */}
        <div className="w-24 h-24 rounded-full border border-gold flex items-center justify-center mb-8">
          <div className="w-20 h-20 rounded-full border border-gold/40 flex items-center justify-center">
            <span className="font-display text-gold text-xl">LOGO</span>
          </div>
        </div>

        <p className="uppercase tracking-[0.3em] text-xs text-champagne mb-4">
          {brand.category} · {brand.location}
        </p>

        <h1 className="font-display text-5xl sm:text-6xl leading-tight text-ivory mb-6">
          {brand.tagline}
        </h1>

        <p className="text-ivory/70 max-w-xl mb-8">
          Hair, skin, nails, makeup and bridal styling.
        </p>

        {/* Rating "ticket" chip — the signature motif, styled like a torn appointment slip */}
        <div className="ticket-card ticket-notch bg-surface border border-gold/30 px-6 py-3 mb-10 inline-flex items-center gap-3">
          <span className="text-gold font-display text-xl">{brand.rating}★</span>
          <span className="w-px h-5 bg-gold/30" />
          <span className="text-ivory/80 text-sm">
            {brand.reviewCount.toLocaleString()} Google reviews
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={whatsappBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-ink font-semibold px-8 py-3.5 rounded-full hover:bg-champagne transition-colors"
          >
            <span className="flex items-center">
              <FaWhatsapp className="mr-2" size={20} />
              Book on WhatsApp
            </span>
          </a>
          <a
            href="#services"
            className="border border-ivory/30 text-ivory px-8 py-3.5 rounded-full hover:border-gold hover:text-gold transition-colors"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}
