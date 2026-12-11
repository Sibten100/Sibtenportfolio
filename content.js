/* ============================================================
   EDIT THIS FILE to change everything written on the website.

   Projects: each one gets its own page (project.html?p=slug).
     cover:   the image on the project card and at the top of its page
     gallery: images shown on the project page, in order
     cols:    2 for landscape slides, 3 for square/portrait images
   Images live in images/<folder>/. Projects without a cover
   get a drawn 3D package mock-up in the colours you choose.
   Leave a field "" (or a list []) to hide it.
   ============================================================ */
(() => {
const g = (folder, nums) => nums.map(n => `images/${folder}/${String(n).padStart(2, "0")}.jpg`);

window.SITE = {
  name: "Sibten",
  fullName: "Sibten Bhorgamdawala",
  role: "Packaging & graphic designer at WOW Skin Science, Bangalore",
  intro: "I design the box you reach for first: packs that work on a crowded kirana shelf, in a modern trade aisle and on an Amazon page. I also take on freelance packaging and brand identity work.",
  location: "Bangalore, India",
  available: "Available for freelance & full-time",

  email: "",                       // e.g. "you@gmail.com" (leave "" to hide)
  phone: "",                       // e.g. "+91 98765 43210" (leave "" to hide)
  resume: "",                      // e.g. "images/Sibten-Resume.pdf" (leave "" to hide)
  links: [
    { label: "Behance", url: "https://www.behance.net/sibtenb" },
    { label: "Instagram", url: "https://www.instagram.com/sibten_creates/" }
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" }
  ],

  about: [
    "I'm Sibten, a packaging and graphic designer in Bangalore. At WOW Skin Science I design packs that have to work on a crowded kirana shelf, in a modern trade aisle and as a thumbnail on Amazon, plus the listing images and Meta ads that sell them. Before that I worked at De Mandarin and Vogue Institute of Art and Design.",
    "Every project goes through the same three steps, which I call the RRR method."
  ],
  process: [
    { step: "Research", text: "The product, the shopper and the shelf it will sit on." },
    { step: "Refer", text: "What the category already does, and where there's room to be different." },
    { step: "Resolution", text: "One clear design, finished down to the dieline and print file." }
  ],

  projects: [
    {
      slug: "face-serum", title: "Face Serum Range", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "A 10% Niacinamide face serum and the colour-coded range of eight serums it leads.",
      subtitle: "Bottle and monocarton for WOW's 10% Niacinamide Advanced Face Serum, built as the template for a range of eight serums.",
      tags: ["Bottle label", "Monocarton", "Range system", "Brand identity"],
      cover: "images/face-serum/01.jpg", gallery: g("face-serum", [1, 2, 4, 5, 8, 6, 7, 3]), cols: 2,
      behance: "https://www.behance.net/gallery/252195875/Face-Serum-Packaging-Design",
      sections: [
        { h: "The pack", text: "A frosted-violet dropper bottle and a matching carton. The active and its strength lead the front, with the supporting ingredients (zinc PCA, mulberry) and the skin benefit listed underneath." },
        { h: "One system, eight serums", text: "The same layout carries across the whole range: 20% Vitamin C, retinol, salicylic acid, alpha arbutin, copper peptide, hyaluronic acid, caffeine and niacinamide. Only the colour changes, so the shelf reads as one family and each serum is easy to find." },
        { h: "Colour and type", text: "A lilac-to-violet palette (#cdd2d6, #9f94c7, #977db8) and the Kade family typeface keep it calm and clinical, with enough warmth for a daily routine." }
      ]
    },
    {
      slug: "bond-elixir", title: "Bond Elixir Oil-in-Serum", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "A premium haircare monocarton and bottle built around repair, shine and lightweight nourishment.",
      subtitle: "Monocarton and bottle for a lightweight hair oil-in-serum with 7 nourishing oils.",
      tags: ["Monocarton", "Bottle label", "Key visuals"],
      cover: "images/bond-elixir/01.jpg", gallery: g("bond-elixir", [1, 2, 3, 5, 6, 7, 8, 9, 10, 4]), cols: 2,
      behance: "https://www.behance.net/gallery/253852007/Bond-Elixir-Oil-in-Serum-Packaging-Design",
      sections: [
        { h: "Design language", text: "Warm amber tones, high-contrast typography and a clear hierarchy create a salon-inspired, premium haircare identity." },
        { h: "Clean hierarchy", text: "Name first, then the format (oil-in-serum), then the proof: 7 nourishing oils with Omega, Vitamin E and Brahmi. Three benefit ticks (repair bonds, smooth frizz, add weightless shine) and a lightweight, non-sticky line finish the carton." },
        { h: "Beyond the box", text: "The same yellow-and-amber system carries into key visuals that show the texture and the result: gloss, smoothness and control." }
      ]
    },
    {
      slug: "face-wash-range", title: "Nine Face Washes", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "One template, nine shades: a face wash range that reads as one shelf.",
      subtitle: "Tube design for nine WOW face washes, from Rice Water to Charcoal.",
      tags: ["Tube design", "Range system", "Colour system"],
      cover: "images/facewash/04.jpg", gallery: g("facewash", [4, 1, 3, 6, 2, 7, 5]), cols: 2,
      behance: "https://www.behance.net/gallery/259226553/Facewash-Packaging-Design",
      sections: [
        { h: "One template. Nine shades.", text: "A tall condensed name, a \"+ active\" line, an ingredient vignette and a gold cap repeat on every tube. Only the colour changes, so the range reads as one shelf." },
        { h: "Grouped by colour", text: "Warm shades for Vitamin C, Ubtan, Papaya and Multani: sun, spice and clay. Cool shades for Rice Water, Aloe Vera and Neem: water, leaf and rice. Charcoal and ACV are the statement pair in grey and red, the boldest colours in the range." }
      ]
    },
    {
      slug: "sea-buckthorn", title: "Himalayan Sea Buckthorn", cat: "Packaging", client: "WOW Life Science", year: "2026",
      text: "A wellness bottle and carton with illustration rooted in the Himalayas.",
      subtitle: "Bottle label and monocarton for WOW Life Science Himalayan Sea Buckthorn Berry Pulp Concentrate, 400 ml.",
      tags: ["Bottle label", "Monocarton", "Illustration"],
      cover: "images/seabuckthorn/01.jpg", gallery: g("seabuckthorn", [1, 2, 4, 6, 3, 5, 7, 8, 9]), cols: 2,
      behance: "https://www.behance.net/gallery/252988767/SeaBuckthorn-Packaging-Design",
      sections: [
        { h: "From berry to bottle", text: "A packaging system rooted in purity, clarity and Himalayan identity. Illustrated sea buckthorn berries and a mountain sit on a warm cream label, so origin is clear before you read a word." },
        { h: "Packaging details", text: "Illustration, typography and origin cues work together in a clean, functional design system: what it naturally contains (vitamins, minerals, omega fatty acids), how it's made (hand-picked and cold-pressed, no added sugar, colour or flavour) and where it comes from (Spiti Valley, around 12,000 ft)." }
      ]
    },
    {
      slug: "soap-range", title: "Four Soaps, One Family", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "Soap cartons where each variant owns a colour and a mood.",
      subtitle: "Carton design for four WOW soaps, sold as 3 × 100 g packs.",
      tags: ["Carton", "Range system"],
      cover: "images/soap/01.jpg", gallery: g("soap", [1, 2, 3, 4]), cols: 2,
      behance: "https://www.behance.net/gallery/259226637/Soap-Packaging-Design",
      sections: [
        { h: "One family", text: "De Tan (exfoliating), Anti Stress (relaxing), Acne Care (purifying) and Moisture Care (nourishing) share one white label panel, so the brand and the benefit read the same way on every box." },
        { h: "A colour per mood", text: "Sunlit orange for De Tan, the warmest colour in the range. Lavender at dusk for Anti Stress, with magnesium, chamomile and lavender oil. Soft sky blue for Moisture Care, with ceramides, shea butter and hyaluronic acid." }
      ]
    },
    {
      slug: "rosemary-spray", title: "Rosemary Water Spray", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "A leave-in scalp spray label inspired by a herb garden after dark.",
      subtitle: "Label design for WOW Pro Hair Growth Rosemary Water Spray, a 200 ml leave-in scalp spray.",
      tags: ["Label design", "Illustration"],
      cover: "images/rosemary-spray/01.jpg", gallery: g("rosemary-spray", [1, 2, 3, 4, 5, 6]), cols: 2,
      behance: "https://www.behance.net/gallery/259226715/Rosemary-Hair-Spray-Packaging-Design",
      sections: [
        { h: "The idea", text: "A herb garden, after dark. Deep rosemary green over amber PET: the colours of the leaf at dusk. The label wraps the bottle like an apothecary jar: quiet, dark and sure." },
        { h: "The sprig", text: "Drawn, not stocked. A hand-drawn rosemary sprig in mint line work stands in for photography. It names the hero ingredient and leaves the dark field room to breathe." },
        { h: "The formula and the form", text: "Rosemary leads; caffeine, niacinamide, peptides and saw palmetto are the supporting cast. Amber PET glows warm where light passes through it, and a black trigger mister keeps the silhouette sharp." }
      ]
    },
    {
      slug: "amazon-pdp", title: "Vitamin C Face Wash: Amazon Images", cat: "E-commerce", client: "Nature Derma", year: "2026",
      text: "A \"Lab Notes\" image system that explains a face wash honestly, one frame at a time.",
      subtitle: "Amazon product detail page (PDP) images for Nature Derma Vitamin C Brightening Face Wash, 175 ml.",
      tags: ["Amazon PDP", "Infographics", "Copywriting"],
      cover: "images/amazon-pdp/12.jpg", gallery: g("amazon-pdp", [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), cols: 3,
      behance: "https://www.behance.net/gallery/259754661/Amazon-PDP-Images",
      sections: [
        { h: "Lab Notes", text: "Every image is styled as a page from a lab notebook, with a figure or table number, so the set reads as one calm, credible explanation instead of a pile of claims." },
        { h: "What the images answer", text: "What it does and doesn't do, how a 30-second wash works, a three-step method, a skin-match checklist, a comparison of four face washes, the full formula, every word on the front of the tube explained, an honest week-by-week timeline, and a myth-versus-fact frame." }
      ]
    },
    {
      slug: "niacinamide-listing", title: "Niacinamide Serum: Listing Images", cat: "E-commerce", client: "WOW Skin Science", year: "2026",
      text: "Listing images for the 10% Niacinamide serum and the wider serum range.",
      subtitle: "E-commerce listing images for WOW 10% Niacinamide Advanced Face Serum and the serum range.",
      tags: ["Listing images", "Art direction"],
      cover: "images/listing/01.jpg", gallery: g("listing", [1, 2, 3, 4, 5, 6, 7, 8]), cols: 3,
      behance: "https://www.behance.net/gallery/252992929/Listing-Image",
      sections: [
        { h: "One benefit per frame", text: "Each image carries a single idea: visible clarity, the niacinamide formula, a silky texture, targeted care, refined results and a daily skin-first ritual. Soft violet light ties them to the pack." },
        { h: "The range", text: "A grid of range shots shows each serum in its own colour world, from grapefruit to water, so the family works together on a search page." }
      ]
    },
    {
      slug: "meta-ads-skin", title: "Meta Ads: Face & Body Care", cat: "Ad creative", client: "WOW Skin Science", year: "2026",
      text: "Scroll-stopping static ads that borrow from dating apps, weather widgets and music players.",
      subtitle: "Static Meta ads for WOW face washes, moisturiser, sunscreen and body mist.",
      tags: ["Meta ads", "Static creative", "Copywriting"],
      cover: "images/meta-face-body/01.jpg", gallery: g("meta-face-body", [1, 2, 3, 4, 5, 6]), cols: 3,
      behance: "https://www.behance.net/gallery/259453857/Meta-Ads-for-Face-Body-Care",
      sections: [
        { h: "Familiar formats", text: "Each ad dresses the product in something people already scroll past every day: a dating-app match for the Ubtan foaming face wash, a weather widget for the Hydrocharge moisturiser, a music player for the Blossom Haze mist." },
        { h: "Offers that still feel fun", text: "Buy-one-get-one offers are written with a wink (\"the second one is for your roommate who's been using yours\") and set in bold, condensed type so the deal reads in a second." }
      ]
    },
    {
      slug: "meta-ads-hair", title: "Meta Ads: Hair Care", cat: "Ad creative", client: "WOW Skin Science", year: "2026",
      text: "Shampoo ads built from family chats, search bars and tear-off posters.",
      subtitle: "Static Meta ads for WOW Onion, ACV and Rosemary shampoos.",
      tags: ["Meta ads", "Static creative", "Copywriting"],
      cover: "images/meta-hair/01.jpg", gallery: g("meta-hair", [1, 2, 3, 4]), cols: 3,
      behance: "https://www.behance.net/gallery/259453803/Meta-Ads-for-Hair-Care",
      sections: [
        { h: "Real-life moments", text: "A family WhatsApp chat sells the onion shampoo (\"Mummy-approved. Nose-approved.\"), a search bar full of \"why is my scalp snowing\" sells the ACV shampoo, and a tear-off poster offers a ₹125 trial of the rosemary shampoo to sceptics." }
      ]
    },
    {
      slug: "graphic-design-2025", title: "Logos, Branding & Print", cat: "Brand identity", year: "2025",
      text: "Logos, stationery, a café menu and social media design.",
      subtitle: "A selection of graphic design work: logos, brand stationery, a menu and social posts.",
      tags: ["Logo design", "Stationery", "Menu", "Social media"],
      cover: "images/gd-2025/03.jpg", gallery: g("gd-2025", [3, 4, 5, 7]), cols: 2,
      behance: "https://www.behance.net/gallery/235472043/Graphic-Design-2025-Portfolio",
      sections: [
        { h: "Logofolio", text: "Marks for Sibten Studio, Coffee Courtesy, Nirmaan Architect and Netwit, among others." },
        { h: "Branding and print", text: "Stationery for Nirmaan Architect, a breakfast and lunch menu for Apricot café, and an editorial social carousel on Met Gala 2025 tailoring." }
      ]
    },
    {
      slug: "myntra-pay-day-sale", title: "Myntra Pay Day Sale", cat: "Concept", type: "poster", colors: ["#e5007d", "#ffe000", "#ff7a00"],
      text: "Creative direction for a Pay Day Sale campaign, from shopper research to a visual direction that stood apart.",
      tags: ["Research", "Competitive analysis", "Creative direction"],
      sections: [{ h: "Overview", text: "Creative direction for a Pay Day Sale campaign. I started with research into how shoppers respond to salary-week offers, then studied how competing fashion platforms ran their sales, and built a visual direction that stood apart from them." }]
    },
    {
      slug: "oryn-nutrition", title: "Oryn Nutrition", cat: "Concept", type: "can", colors: ["#e8a317", "#7a3e12", "#ffffff"],
      text: "An affordable Indian protein brand, built from the name up.",
      tags: ["Brand identity", "Packaging", "Pitch deck"],
      sections: [{ h: "Overview", text: "An affordable Indian protein brand: whey and pea protein, fortified with vitamins, in a Kesar Badam flavour. I built the brand identity from the name up and the pitch deck to go with it." }]
    },
    {
      slug: "nuclr", title: "NUCLR", cat: "Concept", type: "box", colors: ["#111111", "#00a0e3", "#ffe000"],
      text: "Science-backed skincare for the mass market: strategy, pitch deck and manufacturer brief.",
      tags: ["Brand strategy", "Pitch deck", "Manufacturer brief"],
      sections: [{ h: "Overview", text: "Science-backed skincare for the mass market, sold pharmacy first and direct to consumer, starting with three products. I made the seed pitch deck, an investor one-pager and the brief for manufacturers." }]
    }
  ],

  // Add real campaign results here to show a Performance marketing page, e.g.
  // { client: "Skincare launch", platform: "Meta Ads", goal: "Sales", trend: [3,4,6,9],
  //   metrics: [{ v: 3.8, d: 1, suf: "×", l: "ROAS" }, { v: 240, pre: "₹", l: "Cost per purchase" }, { v: 1850, l: "Orders" }] }
  campaigns: [],

  skills: [
    { name: "Packaging design", color: "#e5007d" },
    { name: "Dielines & print files", color: "#ffe000" },
    { name: "Brand identity & logos", color: "#00a0e3" },
    { name: "Amazon & listing images", color: "#ff9a00" },
    { name: "Meta ad creative", color: "#0866ff" },
    { name: "Shelf & shopper research", color: "#34a853" },
    { name: "Adobe Illustrator & Photoshop", color: "#ff3366" },
    { name: "Pitch decks", color: "#7c3aed" }
  ],

  experience: [
    { when: "Now", what: "Graphic designer", where: "WOW Skin Science, Bangalore", text: "Packaging for general and modern trade, Amazon listing images and Meta ad creative." },
    { when: "Earlier", what: "Designer", where: "De Mandarin", text: "" },
    { when: "Earlier", what: "Designer", where: "Vogue Institute of Art and Design", text: "" }
  ],
  education: []
};
})();
