import { useState } from "react";
import { serviceCategories } from "../data/salonData";

export default function Services() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id);
  const active = serviceCategories.find((c) => c.id === activeId);

  return (
    <section id="services" className="py-24 px-6 bg-ink">
      <div className="max-w-5xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-xs text-champagne mb-3 text-center">
          What We Offer
        </p>
        <h2 className="font-display text-4xl text-ivory text-center mb-12">
          Services
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                activeId === cat.id
                  ? "bg-gold text-ink border-gold"
                  : "border-ivory/20 text-ivory/70 hover:border-gold hover:text-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Service list styled as ticket cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {active.items.map((item) => (
            <div
              key={item}
              className="ticket-card ticket-notch bg-surface border border-gold/20 px-6 py-4 flex items-center justify-between"
            >
              <span className="text-ivory">{item}</span>
              <span className="text-gold text-xs uppercase tracking-widest">Book</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
