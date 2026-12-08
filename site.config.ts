import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Bahar Catering",
  tagline: "Finger food, party and event catering in Toronto for weddings, engagements, birthdays and gatherings.",
  category: "Catering company",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://bahar-catering-ca.vercel.app",

  theme: {
    preset: "catering-events",
    colors: { accent: "#b19d8c" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Registered catering company in Toronto",
    headline: "Finger food and event catering for every gathering",
    subhead: "Bahar Catering is a registered catering company in Toronto, serving finger food and party platters and luxury catering for weddings, engagements, birthdays and family gatherings. Send us a DM on Instagram, or text or call 416-456-2448 Monday to Friday, 1 PM to 7 PM.",
    primaryCta: { label: "DM to inquire", href: "https://ig.me/m/bahar.catering" },
    images: [
      { src: "/images/post-2.jpg", alt: "A round platter of golden finger food bites garnished with maple leaves from Bahar Catering", width: 720, height: 1280 },
      { src: "/images/post-7.jpg", alt: "A long buffet table of canapes, sliders and appetizers set up by Bahar Catering", width: 720, height: 1279 },
      { src: "/images/post-5.jpg", alt: "An elegant tiered dessert and appetizer table in a bright event room by Bahar Catering", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Registered catering company in Toronto",
    "Finger food and party platters",
    "Luxury event catering for weddings and engagements",
    "Birthday, memorial and family gathering catering",
  ],

  about: {
    title: "Welcome to Bahar Catering",
    body: [
      "Bahar Catering is a registered catering company in Toronto. Our tables range from colourful finger food platters and canapes to elegant dessert displays and fruit boards for weddings, engagements, birthdays and gatherings.",
      "For inquiries, send us a DM on Instagram, or text or call 416-456-2448, Monday to Friday, 1 PM to 7 PM.",
    ],
    image: { src: "/images/post-7.jpg", alt: "A long buffet table of canapes, sliders and appetizers set up by Bahar Catering", width: 720, height: 1279 },
  },

  menu: {
    label: "Services",
    title: "Catering for every occasion",
    variant: "list",
    showPrices: false,
    priceNote: "Send us a DM, or text or call 416-456-2448 Monday to Friday, 1 PM to 7 PM, for a quote.",
    groups: [
      {
        title: "Catering",
        items: [
          { name: "Finger food and party platters", description: "Colourful platters of finger food bites for parties and events." },
          { name: "Luxury event catering", description: "Elegant catering for weddings and engagements." },
          { name: "Birthday catering", description: "Platters and displays for birthday celebrations." },
          { name: "Memorial and family gatherings", description: "Catering for memorials and family gatherings." },
        ],
      },
    ],
    footnote: "Inquiries by Instagram DM, or text or call Monday to Friday, 1 PM to 7 PM.",
  },

  gallery: {
    title: "Recent events",
    items: [
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "A round platter of golden finger food bites garnished with maple leaves from Bahar Catering", caption: "Finger food platter", href: "https://www.instagram.com/p/DgdiXFPIC6M/" },
      { src: "/images/post-7.jpg", width: 720, height: 1279, alt: "A long buffet table of canapes, sliders and appetizers set up by Bahar Catering", caption: "A buffet table", href: "https://www.instagram.com/p/DfYl2naukq0/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "An elegant tiered dessert and appetizer table in a bright event room by Bahar Catering", caption: "An elegant event table", href: "https://www.instagram.com/p/DftOamSITSU/" },
      { src: "/images/post-10.jpg", width: 720, height: 1279, alt: "A fresh fruit platter with melon, strawberries and grapes from Bahar Catering", caption: "Fruit platter", href: "https://www.instagram.com/p/Dep_b9-R1CU/" },
      { src: "/images/post-3.jpg", width: 720, height: 1279, alt: "A grazing display of appetizers and a decorated cake from Bahar Catering", caption: "A grazing display", href: "https://www.instagram.com/p/DgJL3mCBvhh/" },
      { src: "/images/post-11.jpg", width: 720, height: 1279, alt: "A fruit board with watermelon, grapes and melon from Bahar Catering", caption: "A fruit board", href: "https://www.instagram.com/p/Dee-hZvofRO/" },
      { src: "/images/post-6.jpg", width: 720, height: 1279, alt: "A candlelit finger food table with canapes and appetizers from Bahar Catering", caption: "A candlelit table", href: "https://www.instagram.com/p/DfieDm5oud6/" },
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A row of colourful appetizer platters on stands from Bahar Catering", caption: "Appetizer platters", href: "https://www.instagram.com/p/DgqwNq-o-It/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "bahar.catering",
    embeds: ["https://www.instagram.com/p/DgdiXFPIC6M/", "https://www.instagram.com/p/DfYl2naukq0/", "https://www.instagram.com/p/DftOamSITSU/"],
  },

  order: {
    label: "How to inquire",
    title: "Plan your catering",
    intro: "Send us a DM on Instagram, or text or call 416-456-2448, Monday to Friday, 1 PM to 7 PM. Please note we do not use WhatsApp or Telegram.",
    headerCtaLabel: "DM to inquire",
    dmMessage: "Hi Bahar Catering! I would like to inquire about catering.\nEvent date:\nEvent type:\nNumber of guests:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/bahar.catering" },
      { label: "Call 416-456-2448", href: "tel:+14164562448" },
    ],
    note: "Toronto, ON. Text and call Monday to Friday, 1 PM to 7 PM.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I inquire?", a: "Send us a DM on Instagram, or text or call 416-456-2448, Monday to Friday, 1 PM to 7 PM." },
    { q: "Do you use WhatsApp or Telegram?", a: "No. Please reach us by Instagram DM, text or phone call." },
    { q: "What events do you cater?", a: "Weddings, engagements, birthdays, memorials and family gatherings, with finger food, party platters and elegant event tables." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    hours: [{ days: "Monday to Friday", time: "1 PM to 7 PM, text and call for inquiries" }],
    phone: "416-456-2448",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/bahar.catering/" },
      { label: "TikTok", href: "https://www.tiktok.com/@bahar.catering" },
    ],
  },

  seo: {
    title: "Bahar Catering | Finger food and event catering in Toronto",
    description: "Registered catering company in Toronto for finger food, party platters and luxury catering for weddings, engagements, birthdays and gatherings. DM, text or call to inquire.",
    keywords: ["Bahar Catering", "Toronto catering", "finger food catering Toronto", "event catering Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
