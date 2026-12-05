/**
 * site.js — Central content data for StoneCraft.
 * All copy, images (Unsplash CDN with auto WebP/optimisation params) and
 * configuration live here so the site is easy to customise per client.
 */

/** Build an optimized Unsplash URL (auto WebP + resize + quality). */
export const img = (id, w = 1200, q = 70) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const COMPANY = {
  name: "StoneCraft",
  fullName: "StoneCraft Marble & Ceiling Industries",
  tagline: "Raw stone. Refined by masters.",
  since: 1998,
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210", // digits only, used for wa.me deep link
  email: "hello@stonecraft.example.com",
  addressLines: ["Plot 42, Marble Industrial Estate", "Sitapura, Jaipur, Rajasthan 302003"],
  hours: ["Mon – Sat: 9:00 AM – 6:00 PM", "Sunday: By appointment"],
  socials: [
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  ],
};

/* Hero background media — cinematic factory footage with poster fallback */
export const HERO = {
  video:
    "https://videos.pexels.com/video-files/3195959/3195959-hd_1920_1080_25fps.mp4",
  poster: img("photo-1615874952396-a4a844e91834", 1600, 60),
  title: "Crafting Timeless Elegance",
  subtitle: `Premium Marble & Ceiling Solutions Since ${COMPANY.since}`,
};

/* About section */
export const ABOUT = {
  heading: "Where Nature Meets Precision",
  paragraphs: [
    "Born in the quarries of Rajasthan in 1998, StoneCraft began as a modest cutting workshop with a single gang saw and an uncompromising belief: every slab of marble carries a story millions of years in the making — our job is simply to let it speak.",
    "Today our 40,000 sq. ft. facility blends CNC wire-saws and five-axis polishing lines with the hands of third-generation artisans. From Makrana marble laid in heritage havelis to acoustic ceiling systems in corporate towers, each commission receives the same obsessive attention to vein, angle and light.",
    "We source responsibly, finish flawlessly, and install with a craftsmanship guarantee — because true luxury is not what something costs, but how long it endures.",
  ],
  image: img("photo-1615876309342-e7cb993c0897", 1100, 72),
  stats: [
    { value: 27, suffix: "+", label: "Years of Experience" },
    { value: 1450, suffix: "+", label: "Projects Completed" },
    { value: 980, suffix: "+", label: "Happy Clients" },
    { value: 60, suffix: "+", label: "Master Artisans" },
  ],
};

/* Products / services grid */
export const PRODUCTS = [
  {
    id: "italian-marble",
    name: "Italian & Makrana Marble",
    description:
      "Statuario, Carrara and pure Makrana white — hand-selected blocks cut to book-matched perfection for floors, stairs and feature walls.",
    image: img("photo-1615874952396-a4a844e91834", 900, 70),
    tall: true,
  },
  {
    id: "false-ceilings",
    name: "Designer False Ceilings",
    description:
      "Gypsum, PVC and wooden-slatted ceiling systems with integrated cove lighting — engineered acoustics, gallery-clean finishes.",
    image: img("photo-1618221195710-dd6b41faaea6", 900, 70),
    tall: false,
  },
  {
    id: "granite-countertops",
    name: "Granite & Quartz Surfaces",
    description:
      "Kitchen countertops, vanity tops and tabletops precision-cut on CNC bridges with polished, honed or leathered finishes.",
    image: img("photo-1584622650111-993a426fbf0a", 900, 70),
    tall: false,
  },
  {
    id: "custom-designs",
    name: "Custom Waterjet Artistry",
    description:
      "Bespoke inlays, medallions and 3D fluted panels — your design rendered in stone by our waterjet and carving studio.",
    image: img("photo-1595429035833-c347a6684972", 900, 70),
    tall: true,
  },
];

/* Process timeline */
export const PROCESS = [
  {
    step: "01",
    icon: "gem",
    title: "Selection",
    description:
      "Blocks are hand-picked at the quarry and mapped for vein direction before a single cut is made.",
  },
  {
    step: "02",
    icon: "scissors",
    title: "Cutting",
    description:
      "CNC gang saws and wire machines slice slabs to ±0.5 mm tolerance with diamond precision.",
  },
  {
    step: "03",
    icon: "sparkles",
    title: "Polishing",
    description:
      "Twenty-stage line polishing and hand-finishing bring out mirror depth or a soft honed glow.",
  },
  {
    step: "04",
    icon: "hammer",
    title: "Installation",
    description:
      "Our in-house craftsmen lay, level and seal on-site — no sub-contractors, no compromises.",
  },
  {
    step: "05",
    icon: "shield",
    title: "Quality Assured",
    description:
      "A 10-point final inspection and written craftsmanship warranty close every project.",
  },
];

/* Portfolio gallery — categories: residential | commercial | custom */
export const PROJECTS = [
  {
    id: "p1",
    title: "Skyline Penthouse Lobby",
    category: "residential",
    location: "Udaipur",
    detail: "Book-matched Italian Statuario with brass inlay throughout the double-height lobby.",
    image: img("photo-1600210492486-724fe5c67fb0", 1000, 70),
    size: "large",
  },
  {
    id: "p2",
    title: "Hotel Meridian Reception",
    category: "commercial",
    location: "Jaipur",
    detail: "Backlit onyx wall and flowing terrazzo floor for a 5-star arrival experience.",
    image: img("photo-1566073771259-6a8506099945", 700, 70),
    size: "small",
  },
  {
    id: "p3",
    title: "Waterjet Mandala Floor",
    category: "custom",
    location: "Private Residence, Delhi",
    detail: "A 12-ft circular mandala of seven stones, cut by waterjet over 240 studio hours.",
    image: img("photo-1618220179428-22790b461013", 700, 70),
    size: "small",
  },
  {
    id: "p4",
    title: "Corporate HQ Ceilings",
    category: "commercial",
    location: "Gurugram",
    detail: "Acoustic wooden-slatted ceiling system across 80,000 sq. ft. of workspace.",
    image: img("photo-1497366216548-37526070297c", 1000, 70),
    size: "large",
  },
  {
    id: "p5",
    title: "Villa Bathroom Suite",
    category: "residential",
    location: "Mumbai",
    detail: "Full Calacatta wrap — vanity, shower and wet-room in a single continuous vein.",
    image: img("photo-1584622650111-993a426fbf0a", 700, 70),
    size: "small",
  },
  {
    id: "p6",
    title: "Temple Restoration",
    category: "custom",
    location: "Pushkar",
    detail: "Hand-carved makrana pillars and flooring restored to 18th-century specifications.",
    image: img("photo-1524492412937-b28074a5d7da", 700, 70),
    size: "small",
  },
  {
    id: "p7",
    title: "Boutique Retail Interiors",
    category: "commercial",
    location: "Bengaluru",
    detail: "Terrazzo counters and fluted plaster ceilings for a flagship lifestyle store.",
    image: img("photo-1441986300917-64674bd600d8", 1000, 70),
    size: "large",
  },
  {
    id: "p8",
    title: "Farmhouse Staircase",
    category: "residential",
    location: "Jaipur",
    detail: "Cantilevered marble staircase with integrated LED nosing and glass balustrade.",
    image: img("photo-1600585154340-be6161a56a0c", 700, 70),
    size: "small",
  },
];

export const GALLERY_FILTERS = [
  { key: "all", label: "All" },
  { key: "residential", label: "Residential" },
  { key: "commercial", label: "Commercial" },
  { key: "custom", label: "Custom" },
];

/* Testimonials carousel */
export const TESTIMONIALS = [
  {
    name: "Rajveer Singh Shekhawat",
    role: "Architect, Studio Aspen",
    quote:
      "StoneCraft executed my most demanding book-matched lobby to date. The veining alignment across 40 slabs was flawless — my client thought it was one piece of stone.",
    avatar: img("photo-1507003211169-0a1dd7228f2d", 200, 70),
    rating: 5,
  },
  {
    name: "Meera Kapoor",
    role: "Homeowner, Mumbai",
    quote:
      "From the showroom to final sealing, everything felt effortless. Three years on, our marble still looks like installation day. This is what craftsmanship means.",
    avatar: img("photo-1494790108377-be9c29b29330", 200, 70),
    rating: 5,
  },
  {
    name: "Arjun Malhotra",
    role: "GM Facilities, TechNova Corp",
    quote:
      "They delivered 80,000 sq. ft. of acoustic ceilings on a brutal deadline without a single snag complaint. Rare combination of speed and precision.",
    avatar: img("photo-1472099645785-5658abf4ff4e", 200, 70),
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Interior Designer, Bengaluru",
    quote:
      "Their waterjet studio turned my hand-drawn medallion into stone poetry. I now specify StoneCraft on every luxury project I touch.",
    avatar: img("photo-1438761681291-039b084b605a", 200, 70),
    rating: 5,
  },
];

/* Project-type dropdown options for the contact form */
export const PROJECT_TYPES = [
  "Marble Flooring",
  "False Ceiling",
  "Countertops & Surfaces",
  "Custom Design / Waterjet",
  "Commercial Project",
  "Other",
];
