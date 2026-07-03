// ============================================================
// SALON CONTENT — everything you'd need to update lives here.
// Swap this file per client to reuse the whole template.
// Items marked TODO are placeholders — confirm with the salon
// before this goes live.
// ============================================================

export const brand = {
  name: "Premium Salon",
  tagline: "Enrich your beauty concepts",
  location: "City Name",
  rating: 4.9,
  reviewCount: 2185,
  category: "Unisex Salon",
  whatsappNumber: "9100000000000", // country code + number, no symbols
  phoneDisplay: "00000 xxxxx",
  instagram: "https://www.instagram.com/beyondus.life/",
  facebook: "https://www.facebook.com/Beyonduslife/", // TODO: confirm exact FB url
  youtube: "https://www.youtube.com/@BeyondusLife", // TODO: confirm exact YouTube url
  googleReviewUrl: "https://www.instagram.com/beyondus.life/", // TODO: swap for their real Google review link
};

// Service categories pulled from their Google Business listing.
// Nails included because their Instagram bio lists it as an offering,
// but exact nail services weren't in the listing — confirm before publishing.
export const serviceCategories = [
  {
    id: "hair",
    label: "Hair",
    items: [
      "Haircut & Styling",
      "Hair Colouring",
      "Balayage & Ombre",
      "Hair Highlighting",
      "Hair Straightening",
      "Keratin Treatment",
      "Botox Hair Treatment",
      "Hair Extensions",
      "Blowdry & Updos",
      "Children's Cuts",
    ],
  },
  {
    id: "skin",
    label: "Skin",
    items: [
      "Basic Facial",
      "Anti-Aging Facial",
      "Acne Facial & Treatment",
      "Botox Facial Treatment",
      "Body Waxing",
    ],
  },
  {
    id: "bridal",
    label: "Bridal",
    items: [
      "Bridal Hair Styling",
      "Bridal Makeup",
      "Groom Grooming",
      "Full Bridal Package",
    ],
  },
  {
    id: "nails",
    label: "Nails", // TODO: confirm actual nail service list with salon
    items: ["Manicure", "Pedicure", "Nail Art"],
  },
];

// Real Google review excerpts, paraphrased and shortened.
export const testimonials = [
  {
    quote:
      "Asked for a precise layered cut and the stylist nailed it exactly to spec — friendly, attentive staff throughout.",
    author: "Google review",
  },
  {
    quote:
      "The stylist listened carefully and delivered exactly the look I wanted.",
    author: "Google review",
  },
  {
    quote:
      "Spotless, well-kept space with a genuinely relaxing atmosphere — easy to recommend.",
    author: "Google review",
  },
];

// Multi-branch data. Only Aluva details are confirmed from the Google
// listing — the other three need real address/phone/hours from the salon
// before launch. Placeholders are marked clearly so nothing false ships.
export const branches = [
  {
    id: "aluva",
    name: "Aluva",
    address:
      "Aluva, Kochi, Kerala 68XXXX",
    phone: "00000 xxxxx", // TODO: confirm with salon
    hours: "Open daily · Closes 10 PM", // TODO: confirm full weekly hours
    mapsUrl: "https://maps.google.com/?q=Toni+Guy+Essensuals+Aluva",
    confirmed: true,
  },
  {
    id: "perumbavoor",
    name: "Location 2",
    address: "TODO: confirm address with salon",
    phone: "TODO",
    hours: "TODO",
    mapsUrl: "#",
    confirmed: false,
  },
  {
    id: "paravur",
    name: "Location 3",
    address: "TODO: confirm address with salon",
    phone: "TODO",
    hours: "TODO",
    mapsUrl: "#",
    confirmed: false,
  },
  {
    id: "nedumbassery",
    name: "Location 4",
    address: "TODO: confirm address with salon",
    phone: "TODO",
    hours: "TODO",
    mapsUrl: "#",
    confirmed: false,
  },
];

export const whatsappBookingUrl = (message = "Hi! I'd like to book an appointment.") =>
  `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
