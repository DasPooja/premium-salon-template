import { brand, whatsappBookingUrl } from "../data/salonData";
import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa6";

export function CTABanner() {
  return (
    <section className="py-20 px-6 bg-gold text-center">
      <h2 className="font-display text-4xl text-ink mb-6">
        Ready for your next look?
      </h2>
      <a
        href={whatsappBookingUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-ink text-gold font-semibold px-8 py-3.5 rounded-full hover:bg-surface transition-colors"
      >
        <span className="flex items-center">
          <FaWhatsapp className="mr-2" size={20} />
          Book on WhatsApp
        </span>
      </a>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink border-t border-gold/20 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full border border-gold flex items-center justify-center font-display text-gold text-xs">
            {/* T&amp;G */}
            LOGO
          </span>
          <span className="font-display text-ivory">{brand.name}</span>
        </div>

        <div className="flex gap-6 text-sm">
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/60 hover:text-gold transition-colors"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href={brand.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/60 hover:text-gold transition-colors"
          >
            <FaFacebook size={20} />
          </a>
          <a
            href={brand.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/60 hover:text-gold transition-colors"
          >
            <FaYoutube size={20} />
          </a>
          <a
            href={brand.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/60 hover:text-gold transition-colors"
          >
            Leave a Review
          </a>
        </div>

        <p className="text-ivory/40 text-xs">
          {brand.phoneDisplay} · {brand.location}, Kerala
        </p>
      </div>
      <p className="flex justify-center items-center text-ivory/60 text-sm">Demo website created for presentation purposes. Images used are placeholders.</p>
      <div className="max-w-5xl mx-auto mt-6 text-center text-ivory/30 text-xs">
        &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
