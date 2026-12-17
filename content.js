/* ============================================================
   EDIT THIS FILE to change everything written on the website.

   Projects: each one gets its own page (project.html?p=slug).
     thumb:   the image on the project card (1200×800, in images/thumbs/)
     cover:   the image at the top of its page (and the card, if no thumb)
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
  studio: "Sibten Studio",
  fullName: "Sibten Bhorgamdawala",
  role: "Packaging, brand identity, e-commerce images and ad creative",
  intro: "Sibten Studio is the design practice of Sibten Bhorgamdawala, a designer at WOW Skin Science. Packs that win the shelf, identities that stick, and the listing images and ads that sell them.",
  location: "Bangalore, India",
  available: "Taking on new projects",

  email: "sibten100@gmail.com",    // leave "" to hide
  phone: "",                       // e.g. "+91 98765 43210" (leave "" to hide)
  resume: "/images/Sibten-Resume.pdf",   // leave "" to hide
  analytics: "G-4VYR097XWG",                // Google Analytics 4 Measurement ID, e.g. "G-ABC123XYZ" (leave "" for none)
  links: [
    { label: "Behance", url: "https://www.behance.net/sibtenb" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sibten-bhorgamdawala-2b62772a9/" }
  ],

  about: [
    "Sibten Studio is me, Sibten Bhorgamdawala: a packaging and graphic designer in Bangalore. The studio covers packaging, brand identity, e-commerce images and ad creative. At WOW Skin Science I design packs that have to work on a crowded kirana shelf, in a modern trade aisle and as a thumbnail on Amazon, plus the listing images and Meta ads that sell them.",
    "Every project goes through the same three steps, which I call the RRR method."
  ],
  process: [
    { step: "Research", text: "The product, the shopper and the shelf it will sit on." },
    { step: "Refer", text: "What the category already does, and where there's room to be different." },
    { step: "Resolution", text: "One clear design, finished down to the dieline and print file." }
  ],

  // "What the studio does" on the home page. cat must match a project category (links to that filter on Work).
  services: [
    { name: "Packaging design", cat: "Packaging", page: "/packaging-design", text: "Cartons, labels, bottles and tubes that win the shelf and still read as a thumbnail online.", items: ["Monocartons & labels", "Range systems", "Dielines & print-ready files"] },
    { name: "Brand identity", cat: "Brand identity", page: "/brand-identity", text: "Logos and visual systems for new brands, or a sharper look for existing ones.", items: ["Logos & marks", "Colour & type systems", "Stationery & print"] },
    { name: "E-commerce images", cat: "E-commerce", page: "/amazon-listing-images", text: "Amazon and marketplace listing images that explain the product in a scroll.", items: ["Amazon PDP image sets", "Infographics", "Copy for every frame"] },
    { name: "Ad creative", cat: "Ad creative", page: "/ad-creative", text: "Scroll-stopping static ads for Meta, built from an idea and designed to sell.", items: ["Meta static ads", "Concepts & copy", "Variants for testing"] },
    { name: "Launch films", cat: "Motion", text: "Short vertical films that bring a new pack to life for Reels, stories and ads.", items: ["Product launch films", "Product animation", "Cut-downs for ads"] },
    { name: "Emailers & interactive", cat: "Emailers", page: "/email-design", text: "Themed CRM emails and playable landing pages, designed and hand-coded in HTML.", items: ["Campaign & flow emails", "Interactive pages", "HTML build"] }
  ],
  steps: [
    { h: "Send a brief", text: "Email what you're making, who it's for and when you need it." },
    { h: "Scope & quote", text: "I'll reply with questions, a plan and a quote." },
    { h: "Design & deliver", text: "Concepts, refinements, then final files ready for print or upload." }
  ],

  // The five cards floating in the home hero (project slugs, back to front)
  heroRotate: ["packaging", "brand identities", "listing images", "ad creative", "emailers"],
  heroStack: ["sea-buckthorn", "glow-os", "face-serum", "hair-wrapped", "face-wash-range"],

  projects: [
    {
      slug: "face-serum", thumb: "images/thumbs/face-serum.jpg", title: "Face Serum Range", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "A 10% Niacinamide face serum and the colour-coded range of eight serums it leads.",
      subtitle: "Bottle and monocarton for WOW's 10% Niacinamide Advanced Face Serum, built as the template for a range of eight serums.",
      tags: ["Bottle label", "Monocarton", "Range system", "Brand identity"],
      cover: "images/face-serum/01.jpg", gallery: g("face-serum", [1, 2, 4, 5, 8, 6, 7, 3]), cols: 2,
      behance: "https://www.behance.net/gallery/252195875/Face-Serum-Packaging-Design",
      film: { src: "/assets/motion/face-serums.mp4", poster: "/assets/motion/face-serums.webp", note: "The range in motion: a 21-second film I made for the launch." },
      sections: [
        { h: "The pack", text: "A frosted-violet dropper bottle and a matching carton. The active and its strength lead the front, with the supporting ingredients (zinc PCA, mulberry) and the skin benefit listed underneath." },
        { h: "One system, eight serums", text: "The same layout carries across the whole range: 20% Vitamin C, retinol, salicylic acid, alpha arbutin, copper peptide, hyaluronic acid, caffeine and niacinamide. Only the colour changes, so the shelf reads as one family and each serum is easy to find." },
        { h: "Colour and type", text: "A lilac-to-violet palette (#cdd2d6, #9f94c7, #977db8) and the Kade family typeface keep it calm and clinical, with enough warmth for a daily routine." }
      ]
    },
    {
      slug: "bond-elixir", thumb: "images/thumbs/bond-elixir.jpg", hoverImg: { src: "images/thumbs/bond-elixir-dieline.jpg", label: "Flat dieline" }, title: "Bond Elixir Oil-in-Serum", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "A premium haircare monocarton and bottle built around repair, shine and lightweight nourishment.",
      subtitle: "Monocarton and bottle for a lightweight hair oil-in-serum with 7 nourishing oils.",
      tags: ["Monocarton", "Bottle label", "Key visuals"],
      cover: "images/bond-elixir/01.jpg", gallery: g("bond-elixir", [1, 2, 3, 5, 6, 7, 8, 9, 10, 4]), cols: 2,
      behance: "https://www.behance.net/gallery/253852007/Bond-Elixir-Oil-in-Serum-Packaging-Design",
      pack3d: {
        dir: "/assets/3d/bond-elixir/",
        carton: { w: 51.5, d: 51.5, h: 102, front: "front.webp", left: "left.webp", back: "back.webp", right: "right.webp", lid: "lid.webp", tuck: "tuck.png", base: "base.webp" },
        bottle: { d: 51, h: 61, collar: 21, collarD: 31, teat: 23, teatD: 14, label: "label.webp", labelH: 52, labelY: 7 },
        hotspots: [
          { on: "front", u: .5, v: .66, title: "Name first", text: "Bond Elixir leads, then the format (oil-in-serum, for hair), then the proof: 7 nourishing oils with Omega, Vitamin E and Brahmi." },
          { on: "front", u: .5, v: .3, title: "Benefits as a ruled list", text: "Reduce breakage, support bond repair, add weightless-looking shine, smooth the appearance of frizz. Thin rules split them so each reads on its own." },
          { on: "right", u: .5, v: .45, title: "Every oil, explained", text: "The side panel gives each oil a small icon and one line on what it does for hair." },
          { on: "left", u: .5, v: .5, title: "Directions and ingredients", text: "How to use, caution and the full ingredient list share one panel, set sideways to fit the narrow carton." },
          { on: "back", u: .5, v: .55, title: "Regulatory panel", text: "Manufacturer details, barcode and net volume, with a clear block left for the batch number, dates and MRP." },
          { on: "lid", u: .5, v: .5, title: "One flat yellow", text: "Pantone 601 C runs across the whole carton, with the WOW logo repeated on the lid." },
          { on: "right", u: .5, v: .9, title: "Built to fit", text: "A custom 51.5 × 51.5 × 102 mm tuck-end carton on 350 gsm FBB board, sized to the glass bottle." },
          { on: "bottle", a: 0, y: 30, title: "Clear label", text: "A 160 × 52 mm clear wrap-around label in black type only, so the golden oil gives the bottle its colour." }
        ]
      },
      sections: [
        { h: "Design language", text: "Warm amber tones, high-contrast typography and a clear hierarchy create a salon-inspired, premium haircare identity." },
        { h: "Clean hierarchy", text: "Name first, then the format (oil-in-serum), then the proof: 7 nourishing oils with Omega, Vitamin E and Brahmi. Three benefit ticks (repair bonds, smooth frizz, add weightless shine) and a lightweight, non-sticky line finish the carton." },
        { h: "Beyond the box", text: "The same yellow-and-amber system carries into key visuals that show the texture and the result: gloss, smoothness and control." }
      ]
    },
    {
      slug: "face-wash-range", thumb: "images/thumbs/face-wash-range.jpg", title: "Nine Face Washes", cat: "Packaging", client: "WOW Skin Science", year: "2026",
      text: "One template, nine shades: a face wash range that reads as one shelf.",
      subtitle: "Tube design for nine WOW face washes, from Rice Water to Charcoal.",
      tags: ["Tube design", "Range system", "Colour system"],
      cover: "images/facewash/04.jpg", gallery: g("facewash", [4, 1, 3, 6, 2, 7, 5]), cols: 2,
      behance: "https://www.behance.net/gallery/259226553/Facewash-Packaging-Design",
      sections: [
        { h: "One template. Nine shades.", text: "A tall condensed name, a \"+ active\" line, an ingredient vignette and a gold cap repeat on every tube. Only the colour changes, so the range reads as one shelf." },
        { h: "Grouped by colour", text: "Warm shades for Vitamin C, Ubtan, Papaya and Multani: sun, spice and clay. Cool shades for Rice Water, Aloe Vera and Neem: water, leaf and rice. Charcoal and ACV are the statement pair in grey and red, the boldest colours in the range." },
        { h: "Taken further", text: "The Rice Water tube from this range became the hero of a self-initiated social campaign.", link: { href: "/project?p=rice-water-campaign", label: "See the Rice Water campaign" } }
      ]
    },
    {
      slug: "sea-buckthorn", thumb: "images/thumbs/sea-buckthorn.jpg", title: "Himalayan Sea Buckthorn", cat: "Packaging", client: "WOW Life Science", year: "2026",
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
      slug: "soap-range", thumb: "images/thumbs/soap-range.jpg", title: "Four Soaps, One Family", cat: "Packaging", client: "WOW Skin Science", year: "2026",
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
      slug: "rosemary-spray", thumb: "images/thumbs/rosemary-spray.jpg", title: "Rosemary Water Spray", cat: "Packaging", client: "WOW Skin Science", year: "2026",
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
      slug: "amazon-pdp", thumb: "images/thumbs/amazon-pdp.jpg", title: "Vitamin C Face Wash: Amazon Images", cat: "E-commerce", client: "Nature Derma", year: "2026",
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
      slug: "niacinamide-listing", thumb: "images/thumbs/niacinamide-listing.jpg", title: "Niacinamide Serum: Listing Images", cat: "E-commerce", client: "WOW Skin Science", year: "2026",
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
      slug: "meta-ads-skin", thumb: "images/thumbs/meta-ads-skin.jpg", title: "Meta Ads: Face & Body Care", cat: "Ad creative", client: "WOW Skin Science", year: "2026",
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
      slug: "meta-ads-hair", thumb: "images/thumbs/meta-ads-hair.jpg", title: "Meta Ads: Hair Care", cat: "Ad creative", client: "WOW Skin Science", year: "2026",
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
      slug: "rice-water-campaign", thumb: "images/thumbs/rice-water-campaign.jpg", title: "Rice Water Face Wash: Social Campaign", cat: "Ad creative", client: "WOW Skin Science (self-initiated)", year: "2026",
      role: "Pack design, art direction and AI-assisted visuals",
      text: "A tube and a social series built around one idea: hydration, shot as sky, water and light.",
      subtitle: "A self-initiated social campaign for WOW's Rice Water + Ceramide face wash. The product and its tube are live; this campaign hasn't run.",
      tags: ["Packaging", "Social campaign", "AI-assisted visuals"],
      cover: "images/rice-water/01.jpg", gallery: g("rice-water", [1, 2, 3, 4, 5, 6]), cols: 2,
      sections: [
        { h: "One world for the whole series", text: "Every post lives in the same place: open sky, calm sea and soft morning light. Big condensed one-word headlines (Hydrate, Lather) carry the message, so the series reads as one campaign in a grid and each post still works alone." },
        { h: "Explain, don't just show", text: "\"What's inside\" breaks the formula into layers that pour out of the tube, and \"AM to PM\" turns the routine into three short steps. Together they answer what's in it and how to use it before anyone opens the listing." },
        { h: "How it was made", text: "I designed the tube label, then used AI image tools to build the scenes around it and art-directed each post, keeping the same pack, palette and type across the series.", link: { href: "/project?p=face-wash-range", label: "See the tube in the Nine Face Washes range" } }
      ]
    },
    {
      slug: "face-serums-film", thumb: "images/thumbs/face-serums-film.jpg", title: "Advanced Face Serums: Range Film", cat: "Motion", client: "WOW Skin Science", year: "2026",
      film: { src: "/assets/motion/face-serums.mp4", poster: "/assets/motion/face-serums.webp" },
      text: "A 21-second vertical film that brings the seven-serum range to life, one bottle at a time.",
      subtitle: "A 21-second vertical launch film for WOW's Advanced Face Serums, built from the range's own bottle designs.",
      tags: ["Motion design", "Product animation", "Reels & stories"],
      sections: [
        { h: "The idea", text: "Seven serums, one family. Bottles float in pairs, a whole field of them fills the frame, a ring of retinol bottles turns, and it ends on the full range lined up with its formulas." },
        { h: "Built for the feed", text: "Made at 9:16 for Reels and stories. Each serum gets its own colour world, so the film works as one piece or cut into short clips for each product." }
      ]
    },
    {
      slug: "moon-petal-film", thumb: "images/thumbs/moon-petal-film.jpg", title: "Moon Petal: Launch Film", cat: "Motion", client: "WOW Skin Science", year: "2026",
      role: "Motion design (the film only, not the pack)",
      film: { src: "/assets/motion/moon-petal.mp4", poster: "/assets/motion/moon-petal.webp" },
      text: "A 20-second moonlit launch film for a ceramide body wash: blossom, water, foam, then the bottle.",
      subtitle: "A 20-second vertical launch film for WOW's Moon Petal Ceramide Body Wash.",
      tags: ["Motion design", "Launch film", "Reels & stories"],
      sections: [
        { h: "The idea", text: "The name sets the mood: a full moon, cherry blossom and petals drifting onto still water. The film builds that world first, turns it into foam, and only then brings in the bottle." },
        { h: "The end card", text: "It closes on the pack among the blossoms with one line, \"A shower in full bloom\", and a Shop Now button, ready to run as a Reel or a story ad." }
      ]
    },
    {
      slug: "glow-os", thumb: "images/thumbs/glow-os.jpg", title: "Glow OS: A Skincare Update", cat: "Emailers", client: "WOW Skin Science",
      emailer: "emailers/glow-os.html", kind: "Email",
      text: "A retinol serum launch dressed up as a software update, from patch notes to a BOGO that's \"installing\".",
      tags: ["Email design", "Concept", "HTML build"],
      sections: [
        { h: "The idea", text: "Launching an Advanced 0.3% Retinol Serum with a Buy 1 Get 1 offer. Instead of another product email, the whole thing plays out as an operating-system update: \"New skincare update available\", patch notes for each benefit, and a terminal that answers questions." },
        { h: "How it reads", text: "Each section is a familiar update screen: what's new, will it run on my skin, how to run it, and the offer installing at the end. Pixel type and pop colours keep it loud in a crowded inbox." }
      ]
    },
    {
      slug: "onion-breaking-news", thumb: "images/thumbs/onion-breaking-news.jpg", title: "Breaking News: Onion Shampoo", cat: "Emailers", client: "WOW Skin Science",
      emailer: "emailers/onion-breaking-news.html", kind: "Email",
      text: "\"Shower drains across India report suspiciously quiet mornings.\" A news-story email for an anti-hairfall shampoo.",
      tags: ["Email design", "Copy concept", "HTML build"],
      sections: [
        { h: "The idea", text: "Less hair in the drain, told as a breaking news investigation. The shampoo is the \"suspect\", the ingredients are the evidence file, and the offer closes the case." },
        { h: "How it reads", text: "A live news banner, an exclusive reveal of the product, a numbered evidence file for the three key ingredients, a three-step how-to and a 10% off code." }
      ]
    },
    {
      slug: "cart-faq", thumb: "images/thumbs/cart-faq.jpg", title: "Got Questions? Cart Recovery Email", cat: "Emailers", client: "WOW Skin Science",
      emailer: "emailers/cart-faq.html", kind: "Email",
      text: "An abandoned-cart email that answers the questions holding people back, instead of just shouting a discount.",
      tags: ["Email design", "CRM flow", "HTML build"],
      sections: [
        { h: "The idea", text: "People leave an Onion Hair Oil in the cart because they're unsure. This email walks them through the real questions: is it right for my hair, how do I use it, what's in it. Then it shows ratings and how easy checkout is." },
        { h: "How it reads", text: "A warm editorial look with serif headlines, a cart card, an FAQ, ratings, a three-step routine and products to complete the routine." }
      ]
    },
    {
      slug: "hair-wrapped", thumb: "images/thumbs/hair-wrapped.jpg", title: "Hair Wrapped", cat: "Emailers", client: "WOW Skin Science",
      emailer: "emailers/hair-wrapped.html", kind: "Interactive",
      text: "A tap-through, year-in-review story for Onion Hair Oil that ends in a personal offer.",
      tags: ["Interactive", "Story format", "HTML build"],
      sections: [
        { h: "The idea", text: "Year-in-review stories are everywhere in December. Hair Wrapped borrows the format for hair: tap through big-number slides about hair fall and routines, see the top five ingredients, and unwrap 15% off at the end." },
        { h: "Try it", text: "Tap the right side of the preview to go forward and the left to go back." }
      ]
    },
    {
      slug: "scalp-spa", thumb: "images/thumbs/scalp-spa.jpg", title: "Scalp Spa", cat: "Emailers", client: "WOW Skin Science",
      emailer: "emailers/scalp-spa.html", kind: "Interactive",
      text: "A 10-second scalp ritual you play: pour, massage in circles and let the stress meter melt to unlock an offer.",
      tags: ["Interactive", "Mini-game", "HTML build"],
      sections: [
        { h: "The idea", text: "Onion Hair Oil works best with a scalp massage, so the page makes you do one. Pour a few drops, rub slow circles on the illustrated scalp and watch the stress level drop until the offer unlocks." },
        { h: "Try it", text: "Tap to pour, then drag in circles over the scalp in the preview." }
      ]
    },
    {
      slug: "graphic-design-2025", thumb: "images/thumbs/graphic-design-2025.jpg", title: "Logos, Branding & Print", cat: "Brand identity", year: "2025",
      text: "Logos, stationery, a café menu and social media design.",
      subtitle: "A selection of graphic design work: logos, brand stationery, a menu and social posts.",
      tags: ["Logo design", "Stationery", "Menu", "Social media"],
      cover: "images/gd-2025/03.jpg", gallery: g("gd-2025", [3, 4, 5, 7]), cols: 2,
      behance: "https://www.behance.net/gallery/235472043/Graphic-Design-2025-Portfolio",
      sections: [
        { h: "Logofolio", text: "Marks for Sibten Studio, Coffee Courtesy, Nirmaan Architect and Netwit, among others." },
        { h: "Branding and print", text: "Stationery for Nirmaan Architect, a breakfast and lunch menu for Apricot café, and an editorial social carousel on Met Gala 2025 tailoring." }
      ]
    }
  ],

  // Add real campaign results here to show a Performance marketing page, e.g.
  // { client: "Skincare launch", platform: "Meta Ads", goal: "Sales", trend: [3,4,6,9],
  //   metrics: [{ v: 3.8, d: 1, suf: "×", l: "ROAS" }, { v: 240, pre: "₹", l: "Cost per purchase" }, { v: 1850, l: "Orders" }] }
  campaigns: [],

  tools: ["InDesign", "Canva", "Higgsfield AI", "Claude"],
  skills: [
    { name: "Packaging design", color: "#FF4D2E" },
    { name: "Dielines & print files", color: "#E8A33D" },
    { name: "Brand identity & logos", color: "#2E3A59" },
    { name: "Amazon & listing images", color: "#C9BBA4" },
    { name: "Meta ad creative", color: "#141414" },
    { name: "Shelf & shopper research", color: "#7A8B6F" },
    { name: "Adobe Illustrator & Photoshop", color: "#B8574A" },
    { name: "Pitch decks", color: "#8C6A9E" },
    { name: "Emailers & interactive HTML", color: "#D97B5F" }
  ]
};
})();
