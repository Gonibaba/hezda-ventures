// ============================================================
// HEZDA Ventures - Centralized Brand & Content Constants
// ============================================================

// --- Brand ---
export const BRAND_NAME = "HEZDA Ventures";
export const BRAND_TAGLINE = "Building a Future Powered by Purpose";
export const BRAND_DESCRIPTION =
  "HEZDA Ventures delivers premium retail, global sourcing, logistics, and business support solutions across Nigeria and beyond.";

// --- Contact ---
export const CONTACT = {
  phone: "+234 803 123 4567",
  email: "hello@hezdaventures.com",
  address: "No. 12 Zaria Road, Kano State, Nigeria",
  whatsapp: "+2348031234567",
};

// --- Nav ---
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

// --- Hero ---
export const HERO = {
  eyebrow: "Trusted Across Nigeria",
  headline: "Building a Future Powered by Purpose",
  subtext:
    "HEZDA Ventures delivers premium retail, global sourcing, reliable logistics, and comprehensive business support solutions across Nigeria.",
  primaryCTA: "Contact Us",
  secondaryCTA: "Explore Services",
} as const;

// --- Services ---
export const SERVICES = [
  {
    icon: "Storefront",
    title: "Retail",
    description:
      "Premium consumer goods and business supplies sourced from trusted manufacturers worldwide, delivered directly to your doorstep.",
  },
  {
    icon: "Globe",
    title: "Global & Local Sourcing",
    description:
      "End-to-end procurement connecting Nigerian businesses to global supply chains with competitive pricing and verified quality.",
  },
  {
    icon: "Truck",
    title: "Delivery Services",
    description:
      "Reliable last-mile logistics with real-time tracking, nationwide coverage, and guaranteed on-time delivery every time.",
  },
  {
    icon: "Handshake",
    title: "Business Support",
    description:
      "Comprehensive advisory, market entry strategy, and operational support for businesses scaling across West Africa.",
  },
] as const;

// --- Why Choose Us ---
export const WHY_CHOOSE_US = {
  headline: "Why Businesses Choose HEZDA",
  subtext:
    "We combine global standards with deep local expertise to deliver exceptional value at every touchpoint.",
  items: [
    {
      icon: "ShieldCheck",
      title: "Proven Reliability",
      description:
        "Years of consistent, dependable service across retail, sourcing, and logistics in Nigeria.",
    },
    {
      icon: "CurrencyDollar",
      title: "Competitive Pricing",
      description:
        "Direct manufacturer relationships and efficient operations keep your costs low without compromising quality.",
    },
    {
      icon: "Buildings",
      title: "Nationwide Reach",
      description:
        "From Kano to Lagos, our logistics network covers every major commercial hub in the country.",
    },
    {
      icon: "ChartBar",
      title: "Quality Assurance",
      description:
        "Rigorous vetting, inspection, and quality control on every product and every shipment.",
    },
  ],
} as const;

// --- Our Promise ---
export const PROMISE = {
  headline: "Our Promise to You",
  subtext:
    "Every engagement is built on four commitments that define how we work, every single day.",
  items: [
    {
      icon: "CheckCircle",
      title: "Quality Products",
      description:
        "Every item sourced meets rigorous quality standards before it reaches your hands.",
    },
    {
      icon: "Package",
      title: "Best Prices",
      description:
        "Direct sourcing and lean operations mean you pay less for more, without compromise.",
    },
    {
      icon: "Clock",
      title: "On-Time Delivery",
      description:
        "Logistics you can count on, with real-time tracking and delivery windows we actually honour.",
    },
    {
      icon: "Headset",
      title: "Every Time",
      description:
        "Consistency is our standard. Whether it is your first order or your hundredth, the same quality applies.",
    },
  ],
} as const;

// --- About ---
export const ABOUT = {
  headline: "About HEZDA Ventures",
  subtext:
    "HEZDA Ventures is a Nigerian-owned enterprise built on the belief that businesses and individuals across West Africa deserve world-class retail, sourcing, and logistics services without the friction of fragmented supply chains.",
  body: [
    "Founded in Kano, we have grown from a local trading house into a multi-service enterprise bridging global supply networks with local demand. Our team combines decades of experience in procurement, freight logistics, retail distribution, and business advisory.",
    "We serve a diverse client base ranging from individual consumers seeking premium imported goods to large enterprises requiring bulk sourcing and nationwide last-mile delivery. Every engagement is backed by our commitment to transparency, reliability, and measurable results.",
  ],
} as const;

// --- Delivery Coverage ---
export const COVERAGE = {
  headline: "Delivery Coverage",
  subtext:
    "Headquartered in Kano with logistics reach spanning every major Nigerian city and commercial corridor.",
  hubs: [
    { city: "Kano", region: "North West", isHQ: true },
    { city: "Lagos", region: "South West", isHQ: false },
    { city: "Abuja", region: "North Central", isHQ: false },
    { city: "Kaduna", region: "North West", isHQ: false },
    { city: "Port Harcourt", region: "South South", isHQ: false },
    { city: "Onitsha", region: "South East", isHQ: false },
  ],
} as const;

// --- Testimonials ---
export const TESTIMONIALS = {
  headline: "What Our Clients Say",
  subtext: "Real feedback from businesses and individuals we serve across Nigeria.",
  items: [
    {
      name: "Amina Yusuf",
      role: "Managing Director",
      company: "Northern Trade Co.",
      quote:
        "HEZDA Ventures transformed our supply chain. Their sourcing team found us better suppliers at lower prices, and delivery has never been more reliable.",
    },
    {
      name: "Chidi Okafor",
      role: "CEO",
      company: "Lagos Retail Group",
      quote:
        "We switched our entire logistics to HEZDA six months ago. On-time delivery rates went from 72% to 98%. The difference to our bottom line has been remarkable.",
    },
    {
      name: "Fatima Ibrahim",
      role: "Owner",
      company: "Kano Essentials",
      quote:
        "As a small business owner, I needed a partner who understood my scale. HEZDA gave me the same attention they give their largest enterprise clients.",
    },
  ],
} as const;

// --- FAQ ---
export const FAQS = [
  {
    question: "What areas does HEZDA Ventures deliver to?",
    answer:
      "We deliver to all 36 states in Nigeria, including the FCT. Our primary logistics hub is in Kano, with regional distribution centres in Lagos, Abuja, and Port Harcourt enabling fast, reliable nationwide coverage.",
  },
  {
    question: "How do I place a sourcing or procurement order?",
    answer:
      "Simply reach out via our contact form, WhatsApp, or phone. Our sourcing team will discuss your requirements, provide a quote, and guide you through the procurement process from order to delivery.",
  },
  {
    question: "What kinds of products can HEZDA source?",
    answer:
      "We source consumer goods, industrial supplies, electronics, textiles, agricultural inputs, and specialised equipment. If it can be manufactured and shipped, we can source it.",
  },
  {
    question: "How long does delivery typically take?",
    answer:
      "Local deliveries within Kano are same-day or next-day. Nationwide deliveries range from 2 to 5 business days depending on the destination. International sourcing timelines vary by product and origin. We provide clear estimates upfront for every order.",
  },
  {
    question: "Do you offer business advisory services separately?",
    answer:
      "Yes. Our business support arm operates independently for clients who need market entry strategy, operational consulting, or regulatory guidance without engaging our sourcing or logistics services.",
  },
] as const;

// --- Footer ---
export const FOOTER = {
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    { label: "Retail", href: "#services" },
    { label: "Sourcing", href: "#services" },
    { label: "Delivery", href: "#services" },
    { label: "Business Support", href: "#services" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  copyright: `HEZDA Ventures. All rights reserved.`,
} as const;
