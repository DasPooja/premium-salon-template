import { brand, whatsappBookingUrl } from "../data/salonData";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink/90 backdrop-blur-sm border-b border-gold/20">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo mark — echoes the salon's real circular gold badge */}
        <a href="#top" className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full border border-gold flex items-center justify-center font-display text-gold text-sm tracking-wide">
            {/* T&amp;G */}
            LOGO
          </span>
          <span className="font-display text-ivory text-lg tracking-wide hidden sm:block">
            Salon Name
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm uppercase tracking-widest text-ivory/80">
          <a href="#services" className="hover:text-gold transition-colors">Services</a>
          <a href="#branches" className="hover:text-gold transition-colors">Branches</a>
          <a href="#reviews" className="hover:text-gold transition-colors">Reviews</a>
          <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
        </nav>

        <a
          href={whatsappBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gold text-ink font-body font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-champagne transition-colors"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
