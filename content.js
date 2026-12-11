/* ============================================================
   EDIT THIS FILE to change everything written on the website.
   Images: put files in the images/ folder and write the path,
   e.g. img: "images/work-1.jpg". Without an img, the site
   draws a 3D package mock-up in the colours you choose.
   Leave a field "" (or a list []) to hide it.
   ============================================================ */
window.SITE = {
  SAMPLE: false,

  name: "Sibten",
  fullName: "Sibten Bhorgamdawala",
  role: "Packaging designer at WOW Skin Science, Bangalore",
  intro: "I design the box you reach for first: packs that work on a crowded kirana shelf and in a modern trade aisle. I also take on freelance packaging and brand identity work.",
  location: "Bangalore, India",
  available: "Open to freelance packaging & brand work",

  email: "",                       // e.g. "you@gmail.com" (leave "" to hide)
  phone: "",                       // e.g. "+91 98765 43210" (leave "" to hide)
  resume: "",                      // e.g. "images/Sibten-Resume.pdf" (leave "" to hide)
  links: [
    { label: "Instagram", url: "https://www.instagram.com/sibten_creates/" }
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
    // { label: "Behance",  url: "https://www.behance.net/your-profile" }
  ],

  about: [
    "I'm Sibten, a packaging designer in Bangalore. At WOW Skin Science I design packs that have to work on a crowded kirana shelf and in a modern trade aisle. Before that I worked at De Mandarin and Vogue Institute of Art and Design.",
    "Every project goes through the same three steps, which I call the RRR method."
  ],
  process: [
    { step: "Research", text: "The product, the shopper and the shelf it will sit on." },
    { step: "Refer", text: "What the category already does, and where there's room to be different." },
    { step: "Resolution", text: "One clear design, finished down to the dieline and print file." }
  ],

  // type: "box" | "pouch" | "can" | "poster"   colors: [main, side, accent]
  projects: [
    { slug: "wow-modern-trade", title: "WOW Skin Science", cat: "Packaging", type: "box", colors: ["#ffffff", "#e5007d", "#111111"], text: "Cartons, labels and shelf-ready packs for beauty and personal care, designed for modern trade.", tags: ["Modern trade", "Cartons", "Labels"] },
    { slug: "wow-general-trade", title: "WOW Skin Science", cat: "Packaging", type: "pouch", colors: ["#00a0e3", "#ffe000", "#111111"], text: "Packs built to stand out on a crowded general trade and kirana shelf.", tags: ["General trade", "Shelf-ready"] },
    { slug: "myntra-pay-day-sale", title: "Myntra Pay Day Sale", cat: "Campaign", type: "poster", colors: ["#e5007d", "#ffe000", "#ff7a00"], text: "Creative direction for a Pay Day Sale campaign. I researched how shoppers respond to salary-week offers, studied how competing fashion platforms ran their sales, and built a visual direction that stood apart from them.", tags: ["Research", "Competitive analysis", "Creative direction"] },
    { slug: "oryn-nutrition", title: "Oryn Nutrition", cat: "Brand concept", type: "can", colors: ["#e8a317", "#7a3e12", "#ffffff"], text: "An affordable Indian protein brand: whey and pea protein, fortified with vitamins, in a Kesar Badam flavour. Brand identity from the name up, plus the pitch deck.", tags: ["Brand identity", "Packaging", "Pitch deck"] },
    { slug: "nuclr", title: "NUCLR", cat: "Brand concept", type: "box", colors: ["#111111", "#00a0e3", "#ffe000"], text: "Science-backed skincare for the mass market, sold pharmacy first and direct to consumer. Seed pitch deck, investor one-pager and the brief for manufacturers.", tags: ["Brand strategy", "Pitch deck", "Manufacturer brief"] }
  ],

  // Add real campaign results here to show the Performance marketing section, e.g.
  // { client: "Skincare launch", platform: "Meta Ads", goal: "Sales", trend: [3,4,6,9],
  //   metrics: [{ v: 3.8, d: 1, suf: "×", l: "ROAS" }, { v: 240, pre: "₹", l: "Cost per purchase" }, { v: 1850, l: "Orders" }] }
  campaigns: [],

  skills: [
    { name: "Packaging design", color: "#e5007d" },
    { name: "Dielines & print files", color: "#ffe000" },
    { name: "Brand identity", color: "#00a0e3" },
    { name: "Shelf & shopper research", color: "#ff9a00" },
    { name: "Competitive analysis", color: "#34a853" },
    { name: "Campaign creative direction", color: "#ff3366" },
    { name: "Pitch decks", color: "#7c3aed" },
    { name: "Performance marketing", color: "#0866ff" }
  ],

  experience: [
    { when: "Now", what: "Packaging designer", where: "WOW Skin Science", text: "Packaging for general and modern trade shelves." },
    { when: "Earlier", what: "Designer", where: "De Mandarin", text: "" },
    { when: "Earlier", what: "Designer", where: "Vogue Institute of Art and Design", text: "" }
  ],
  education: []
};
