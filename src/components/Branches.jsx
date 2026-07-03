import { useState } from "react";
import { branches } from "../data/salonData";

export default function Branches() {
  const [activeId, setActiveId] = useState(branches[0].id);
  const active = branches.find((b) => b.id === activeId);

  return (
    <section id="branches" className="py-24 px-6 bg-surface">
      <div className="max-w-4xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-xs text-champagne mb-3 text-center">
          Find Us
        </p>
        <h2 className="font-display text-4xl text-ivory text-center mb-12">
          Our Branches
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {branches.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveId(b.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                activeId === b.id
                  ? "bg-gold text-ink border-gold"
                  : "border-ivory/20 text-ivory/70 hover:border-gold hover:text-gold"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="ticket-card ticket-notch bg-ink border border-gold/30 px-8 py-8 max-w-xl mx-auto text-center">
          <h3 className="font-display text-2xl text-gold mb-3">{active.name}</h3>

          {active.confirmed ? (
            <>
              <p className="text-ivory/80 mb-2">{active.address}</p>
              <p className="text-ivory/60 text-sm mb-1">{active.hours}</p>
              <p className="text-ivory/60 text-sm mb-6">{active.phone}</p>
              <a
                href={active.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-gold text-gold px-6 py-2.5 rounded-full hover:bg-gold hover:text-ink transition-colors text-sm"
              >
                Get Directions
              </a>
            </>
          ) : (
            <p className="text-ivory/50 text-sm italic">
              Details for this branch coming soon — contact the Aluva branch
              for now.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
