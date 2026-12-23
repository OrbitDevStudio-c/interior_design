// Single source of truth for every piece of site copy.
//
// Swapping in real work:
// 1. Put photos in public/projects/ and use their paths as image ids, e.g. "/projects/penthouse-1.jpg".
//    Anything that is not a path is treated as an Unsplash photo id.
// 2. Replace PROJECTS, TESTIMONIALS, STATS and TRANSFORMATIONS with real data.
// 3. Flip the matching SAMPLE flag to false; the "concept" / "illustrative" labels then disappear.
// 4. Set the keys in .env (see .env.example) to email enquiries, link a booking calendar and Google reviews.

export const SAMPLE = { projects: true, testimonials: true, figures: true, transformations: true, rates: true };

export const CONFIG = {
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY ?? "",
  bookingUrl: import.meta.env.VITE_BOOKING_URL ?? "",
  googleReviewsUrl: import.meta.env.VITE_GOOGLE_REVIEWS_URL ?? "",
};

export const STUDIO = {
  name: "AURA",
  email: "hello@auradesignstudio.in",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  address: ["Level 4, Executive Plaza, Bandra West,", "Mumbai, Maharashtra 400050"],
  mapQuery: "Bandra West, Mumbai 400050",
};

export const whatsappLink = (text) =>
  `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject, body) =>
  `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// TODO: swap the Instagram / LinkedIn roots for the studio's real profile URLs.
export const SOCIALS = [
  { name: "Instagram", href: "https://instagram.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  {
    name: "WhatsApp",
    href: whatsappLink("Hi AURA Design Studio, I would like to schedule a consultation."),
  },
];

export const NAV = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "process", label: "Process" },
  { id: "estimate", label: "Estimate" },
  { id: "contact", label: "Contact" },
];

export const HERO_SLIDES = [
  { image: "1618221195710-dd6b41faaea6", title: "The Obsidian Penthouse", place: "Mumbai", caption: "Charcoal marble, velvet and timeless geometry" },
  { image: "1600585154340-be6161a56a0c", title: "Villa Lumina", place: "Alibaug", caption: "Double-height glass facades and natural stone" },
  { image: "1616486338812-3dadae4b4ace", title: "The Culinary Hearth", place: "Delhi NCR", caption: "Precision joinery and monolithic marble islands" },
];

export const STATS = {
  projects: { value: 250, suffix: "+", label: "Projects brought to life", sub: "Residential and commercial" },
  clients: { value: 180, suffix: "+", label: "Private clients served", sub: "Mumbai, Bangalore, Delhi" },
  years: { value: 5, suffix: "+", label: "Years of design mastery", sub: "Established 2020" },
  team: { value: 20, suffix: "+", label: "Design specialists", sub: "Engineers and design leads" },
};

export const CURATORS = [
  { name: "Diya Shah", role: "Lead Interior Designer", bio: "Merges timeless classic proportions with sharp contemporary lines and custom profile lighting." },
  { name: "Archi Mehta", role: "Lead Frontend & Tech Architect", bio: "Transforms spatial concepts into high-performance digital experiences with zero layout shifts." },
];

export const SERVICES = [
  { title: "Living Room Architecture", image: "1600210491892-03d54c0aaf87", desc: "Expansive social volumes with Italian marble backings, bespoke modular seating and ambient cove lighting." },
  { title: "Modular Kitchen & Dining", image: "1556911220-e15b29be8c8f", desc: "German engineering, monolithic marble islands, handleless cabinetry and chef-grade appliance integration." },
  { title: "Bedroom Sanctuary Suites", image: "1505693416388-ac5ce068fe85", desc: "Private retreats with fluted oak acoustic walls, custom dressing lounges and warm low-glare lighting." },
  { title: "Executive Office Interiors", image: "1497366216548-37526070297c", desc: "Collaborative workspaces, private boardrooms and sound-engineered pods that carry corporate prestige." },
  { title: "Commercial & Hospitality", image: "1517248135467-4c7edcad34c4", desc: "Experiential environments for luxury retail showrooms, restaurants and private hospitality lounges." },
  { title: "Bespoke Object & Furniture", image: "1555041469-a586c61ea9bc", desc: "Custom pieces in seasoned oak, patinated brass, hand-picked marble and Belgian linen upholstery." },
  { title: "Architectural False Ceiling", image: "1600607687939-ce8a6c25118c", desc: "Layered floating ceilings concealing HVAC ducts, sound networks and micro magnetic track profiles." },
  { title: "Atmospheric Lighting Design", image: "1513506003901-1e6a229e2d15", desc: "Layered lighting that shapes spatial depth, accents texture and adapts between day and night." },
];

const G = {
  obsidian: "1618219908412-a29a1bb7b86e",
  villa: "1600585154340-be6161a56a0c",
  office: "1497366216548-37526070297c",
  kitchen: "1556911220-e15b29be8c8f",
  bedroom: "1505693416388-ac5ce068fe85",
  lounge: "1600210491892-03d54c0aaf87",
  loft: "1522771739844-6a9f6d5f14af",
  chandelier: "1600607687939-ce8a6c25118c",
};

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const project = ({ name, images, ...rest }) => ({
  id: slugify(name),
  slug: slugify(name),
  name,
  images: images.map((key) => G[key] ?? key),
  video: "/obsidian-penthouse.mp4",
  ...rest,
});

export const PROJECTS = [
  project({
    name: "The Obsidian Penthouse", category: "Apartment", images: ["obsidian", "loft", "bedroom", "lounge"],
    location: "Mumbai, MH", type: "4 BHK Penthouse", area: "4,200 sq. ft.", timeline: "Jan – Jun 2025",
    desc: "A bold, dark-themed penthouse balancing charcoal grey marble with gold-inlay profile lines and rich velvet textures.",
    brief: "A young family wanted a dramatic, hotel-grade penthouse that still felt warm enough for everyday living.",
    approach: "We split the plan into a dark, enveloping entertaining wing and a lighter private wing, tied together by one continuous gold-inlay line.",
    materials: ["Nero Marquina marble", "Brushed brass inlays", "Charcoal velvet", "Smoked oak flooring"],
  }),
  project({
    name: "Villa Lumina", category: "Villa", images: ["villa", "chandelier", "lounge", "bedroom"],
    location: "Alibaug, MH", type: "5 BHK Luxury Villa", area: "7,500 sq. ft.", timeline: "Mar – Nov 2024",
    desc: "An expansive minimalist villa using double-height glass facades, monolithic natural stone walls and ambient cove lighting.",
    brief: "A weekend home that opens fully to the coast without giving up privacy or shade.",
    approach: "Double-height glazing faces the sea while stone walls wrap the private rooms; cove lighting carries the glow into the evening.",
    materials: ["Kota stone", "Teak louvres", "Lime plaster", "Low-iron glass"],
  }),
  project({
    name: "Synergy Corporate HQ", category: "Office", images: ["office", "loft", "obsidian", "kitchen"],
    location: "Bangalore, KA", type: "Open Floor Plan", area: "12,000 sq. ft.", timeline: "Feb – Aug 2025",
    desc: "A corporate headquarters with biophilic partition walls, executive private suites and customisable acoustic ceilings.",
    brief: "A fast-growing team needed focus space, client-facing prestige and room to double in size.",
    approach: "Biophilic partitions divide the floor into neighbourhoods, while acoustic ceilings and phone pods keep the open plan quiet.",
    materials: ["Acoustic felt baffles", "Preserved moss walls", "Oak veneer", "Powder-coated steel"],
  }),
  project({
    name: "The Culinary Hearth", category: "Kitchen", images: ["kitchen", "lounge", "villa", "bedroom"],
    location: "Delhi NCR", type: "Modular Kitchen", area: "650 sq. ft.", timeline: "Apr – Jun 2025",
    desc: "A sleek kitchen pairing handleless matte black cabinetry, built-in cooktops and a monolithic marble island.",
    brief: "A serious home cook wanted a professional workflow hidden inside a calm, handleless kitchen.",
    approach: "We planned around the prep, cook and clean triangle and centred it on a single marble island with integrated storage.",
    materials: ["Matte lacquer cabinetry", "Calacatta marble island", "Brushed steel", "Integrated appliances"],
  }),
  project({
    name: "Sanctuary Master Bedroom", category: "Bedroom", images: ["bedroom", "obsidian", "loft", "chandelier"],
    location: "Pune, MH", type: "Master Suite", area: "800 sq. ft.", timeline: "Jun – Sep 2024",
    desc: "A tranquil master suite with fluted oak panels, warm brushed brass sconces and an integrated private dressing lounge.",
    brief: "A restful suite with generous dressing space and no visual clutter.",
    approach: "Fluted oak panels conceal storage and soften acoustics; low, warm sconces replace glaring overhead light.",
    materials: ["Fluted white oak", "Brushed brass sconces", "Wool carpet", "Linen drapery"],
  }),
  project({
    name: "The Marble Lounge", category: "Living Room", images: ["lounge", "villa", "chandelier", "office"],
    location: "Hyderabad, TS", type: "Grand Living", area: "1,200 sq. ft.", timeline: "Jan – May 2025",
    desc: "A formal entertaining salon centred on a backlit bookmatched Italian marble wall and bespoke modular seating.",
    brief: "A formal salon for large gatherings that could still host quiet evenings.",
    approach: "A backlit bookmatched marble wall anchors the room, with modular seating that regroups for large or small groups.",
    materials: ["Bookmatched Statuario", "Bouclé upholstery", "Bronze mirror", "Dimmable LED backlighting"],
  }),
  project({
    name: "Minimalist Loft Studio", category: "Apartment", images: ["loft", "kitchen", "obsidian", "lounge"],
    location: "Mumbai, MH", type: "2 BHK Urban Loft", area: "1,500 sq. ft.", timeline: "Feb – May 2024",
    desc: "An open-plan urban loft with smart partition shelves, polished micro-concrete floors and custom track lighting.",
    brief: "A compact city home that had to feel open yet work hard on storage.",
    approach: "Open shelving zones the space without walls, and track lighting re-shapes each zone through the day.",
    materials: ["Micro-concrete floors", "Blackened steel shelving", "Ash veneer", "Magnetic track lights"],
  }),
  project({
    name: "The Chandelier Estate", category: "Villa", images: ["chandelier", "villa", "bedroom", "office"],
    location: "Chennai, TN", type: "6 BHK Manor", area: "8,200 sq. ft.", timeline: "Mar – Dec 2025",
    desc: "A grand formal hall led by a double-ring brass chandelier, arched floor-to-ceiling windows and silk wallcoverings.",
    brief: "A heritage-inspired hall that felt grand without feeling cold.",
    approach: "We scaled the double-ring chandelier to the arched windows and warmed the volume with silk wallcoverings and layered rugs.",
    materials: ["Custom brass chandelier", "Silk wallcovering", "Herringbone parquet", "Hand-knotted rugs"],
  }),
];

// Before/after pairs. Use two photos of the same room from the same angle.
export const TRANSFORMATIONS = [
  { title: "Living room", before: "1513694203232-719a280e022f", after: "1600210492486-724fe5c67fb0" },
  { title: "Kitchen", before: "1484154218962-a197022b5858", after: "1556911220-e15b29be8c8f" },
];

// Cost estimator. Rates are ₹ per sq. ft. for design + execution: replace with the studio's own.
export const ESTIMATOR = {
  area: { min: 100, max: 10000, step: 50, initial: 1500 },
  types: [
    { label: "Apartment", factor: 1 },
    { label: "Villa", factor: 1.2 },
    { label: "Office", factor: 0.85 },
    { label: "Kitchen", factor: 1.6 },
    { label: "Bedroom", factor: 1.1 },
    { label: "Living Room", factor: 1.05 },
    { label: "Commercial", factor: 0.95 },
  ],
  finishes: [
    { label: "Essential", rate: 1800, weeks: 1, desc: "Quality laminates, standard hardware and clean modern detailing." },
    { label: "Premium", rate: 3000, weeks: 1.15, desc: "Veneers, engineered stone, soft-close fittings and layered lighting." },
    { label: "Signature", rate: 4800, weeks: 1.3, desc: "Italian marble, bespoke furniture, brass detailing and smart controls." },
  ],
  split: [
    { label: "Design & planning", share: 0.1 },
    { label: "Materials & execution", share: 0.72 },
    { label: "Furnishing & styling", share: 0.18 },
  ],
};

export const MEETING_TYPES = ["Studio visit", "Video call", "Site visit"];
export const TIME_SLOTS = ["10:00 – 12:00", "12:00 – 14:00", "14:00 – 16:00", "16:00 – 18:00"];

export const CATEGORIES = ["All", ...new Set(PROJECTS.map((p) => p.category))];

export const STANDARDS = [
  { title: "Premium Grade Materials", desc: "Imported Italian marble, seasoned European oak, architectural brass profiles and certified low-VOC finishes." },
  { title: "Bespoke Customisation", desc: "Zero cookie-cutter templates. Every layout, millwork detail and fixture is drawn from scratch for your space." },
  { title: "Timeline Discipline", desc: "Structured project dashboards with weekly milestone audits keep handover punctual." },
  { title: "Transparent Commercials", desc: "Detailed bill of quantities with no hidden markups. Engineering value is optimised without sacrificing elegance." },
  { title: "Technical Mastery", desc: "Led by designer Diya and structural engineers experienced in structural alterations and MEP networks." },
  { title: "Five-Year Legacy", desc: "Turnkey residences, penthouses and corporate headquarters across major Indian metros." },
];

export const STEPS = [
  { title: "Architectural Consultation", image: "1618221195710-dd6b41faaea6", desc: "An in-depth conversation with lead designer Diya on your spatial requirements, lifestyle, aesthetic sensibilities and budget." },
  { title: "Schematic Planning & Layouts", image: "1600585154526-990dced4db0d", desc: "Precision 2D floor plans, spatial zoning, mechanical routing, material boards and structured project milestones." },
  { title: "3D Visualisation & Sampling", image: "1613977257363-707ba9348227", desc: "Photorealistic 3D walkthroughs, then hands-on marble, veneer and brass selection at partner galleries in Mumbai and Delhi." },
  { title: "On-site Execution & Supervision", image: "1581858726788-75bc0f6a952d", desc: "Execution led by dedicated site managers under Diya's oversight, with immaculate joinery and no tolerance for deviation." },
  { title: "Commissioning & Handover", image: "1616594039964-ae9021a400a0", desc: "Full quality audit, deep cleaning, white-glove styling and final key handover, delivered on time." },
];

export const TESTIMONIALS = [
  { name: "Vikram & Shalini Malhotra", role: "Private villa owners", place: "Alibaug Villa Residence", quote: "Working with lead designer Diya was a masterclass in collaboration. Diya turned our coastal property into an architectural sanctuary, and the handover arrived precisely on schedule." },
  { name: "Rohan Sen", role: "Chief Executive, Synergy Tech", place: "Bangalore HQ", quote: "Our headquarters demanded brand prestige and real acoustic focus. AURA delivered biophilic layouts, custom boardroom tables and private executive suites with no compromises." },
  { name: "Dr. Ananya Goel", role: "Penthouse owner", place: "Mumbai Penthouse", quote: "The penthouse exceeded every benchmark. Italian charcoal marble, concealed profile lighting and custom furniture that look straight out of a design journal." },
  { name: "Kabir & Meera Dev", role: "Private duplex owners", place: "Delhi NCR Duplex", quote: "From first consultation to white-glove handover, the professionalism was immaculate. The kitchen is a chef's dream and the double-height salon is breathtaking." },
];

export const FAQS = [
  { q: "What is AURA's core design signature?", a: "Monolithic modern luxury: Italian marble, dark smoked oak, architectural brass profiles and concealed ambient lighting. Lead designer Diya tailors every design language to your space and lifestyle." },
  { q: "How long does a turnkey residence take?", a: "Turnkey luxury penthouses typically take 75 to 90 days. Custom villas and corporate headquarters generally span 120 to 180 days. A binding milestone schedule is signed before execution begins." },
  { q: "Who supervises daily site operations?", a: "A dedicated on-site project engineer oversees daily installation, with direct design audits by lead designer Diya. Clients receive weekly photo dashboards tracking progress." },
  { q: "Do you provide 3D walkthroughs before procurement?", a: "Yes. Photorealistic 3D walkthroughs and material sampling boards are finalised in stage three, before any materials are procured or demolition begins." },
  { q: "Can clients select marble slabs and hardware themselves?", a: "Yes. We arrange curated visits to partner stone and hardware galleries in Mumbai, Delhi and Bangalore to hand-select bookmatches, veneers and lighting." },
  { q: "Is there a fee for the first consultation?", a: "No. The initial discussion and feasibility review is complimentary, covering your aspirations, floor plans, budget and timeline." },
];

export const PROJECT_TYPES = ["Apartment", "Villa", "Office", "Kitchen", "Bedroom", "Living Room", "Commercial"];
export const BUDGETS = ["₹5L – 10L", "₹10L – 25L", "₹25L – 50L", "₹50L – 1Cr", "₹1Cr+"];
