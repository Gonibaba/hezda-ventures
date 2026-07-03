import { useState, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Toaster, toast } from "sonner";
import {
  Storefront,
  Globe,
  Truck,
  Handshake,
  ShieldCheck,
  CurrencyDollar,
  Buildings,
  ChartBar,
  CheckCircle,
  Package,
  Clock,
  Headset,
  CaretDown,
  List,
  X,
  ArrowUp,
  Star,
  MapPin,
  Phone,
  Envelope,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as C from "./constants";

// ---- Icon Map ----
const iconMap: Record<string, React.ElementType> = {
  Storefront,
  Globe,
  Truck,
  Handshake,
  ShieldCheck,
  CurrencyDollar,
  Buildings,
  ChartBar,
  CheckCircle,
  Package,
  Clock,
  Headset,
};

// ---- Contact Form Schema ----
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^(\+234|0)[0-9]{10}$/, "Enter a valid Nigerian phone number"),
  email: z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type ContactFormData = z.infer<typeof contactSchema>;

// ---- Animation Presets ----
const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// ============================================================
// NAVBAR
// ============================================================
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
          <a
            href="#home"
            className="font-display font-bold text-xl tracking-tight text-hezda-blue"
          >
            {C.BRAND_NAME}
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {C.NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-hezda-slate hover:text-hezda-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-full bg-hezda-blue text-white hover:bg-hezda-blue/90 transition-all active:scale-[0.98]"
            >
              Get Started
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-hezda-slate"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col pt-24 px-6"
            >
              {C.NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-lg font-medium text-hezda-slate border-b border-slate-100"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-6 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-full bg-hezda-blue text-white"
              >
                Get Started
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ============================================================
// HERO
// ============================================================
function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-hezda-blue/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-hezda-orange/4 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-hezda-orange mb-4">
              {C.HERO.eyebrow}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-hezda-slate mb-6">
              {C.HERO.headline}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[540px] mb-8">
              {C.HERO.subtext}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-full bg-hezda-blue text-white hover:bg-hezda-blue/90 transition-all active:scale-[0.98] shadow-lg shadow-hezda-blue/20"
              >
                {C.HERO.primaryCTA}
              </a>
              <a
                href="#services"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-full border-2 border-slate-200 text-hezda-slate hover:border-hezda-blue hover:text-hezda-blue transition-all active:scale-[0.98]"
              >
                {C.HERO.secondaryCTA}
              </a>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/hezda-logistics/800/600"
                alt="HEZDA logistics and sourcing"
                className="w-full h-full object-cover"
                loading="eager"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-hezda-blue/20 to-transparent" />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-hezda-orange/10 rounded-2xl hidden lg:block" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-hezda-green/10 rounded-full hidden lg:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SECTION HEADER (reusable)
// ============================================================
function SectionHeader({
  headline,
  subtext,
}: {
  headline: string;
  subtext: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center max-w-2xl mx-auto mb-16"
    >
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-hezda-slate mb-4">
        {headline}
      </h2>
      <p className="text-slate-600 leading-relaxed">{subtext}</p>
    </motion.div>
  );
}

// ============================================================
// SERVICES (Bento Grid)
// ============================================================
function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="py-20 sm:py-28 bg-hezda-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-hezda-orange mb-3">
            What We Do
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-hezda-slate mb-4">
            Our Services
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Four integrated capabilities that power your business end to end.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {C.SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                whileHover={reduce ? {} : { y: -6 }}
                className="group relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 hover:shadow-lg hover:border-hezda-blue/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-hezda-blue/8 flex items-center justify-center mb-5 group-hover:bg-hezda-blue group-hover:text-white transition-all duration-300">
                  {Icon && (
                    <Icon
                      size={24}
                      weight="duotone"
                      className="text-hezda-blue group-hover:text-white transition-colors"
                    />
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-hezda-slate mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// WHY CHOOSE US
// ============================================================
function WhyChooseUsSection() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headline={C.WHY_CHOOSE_US.headline}
          subtext={C.WHY_CHOOSE_US.subtext}
        />

        <motion.div
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {C.WHY_CHOOSE_US.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="text-center sm:text-left"
              >
                <div className="w-11 h-11 rounded-xl bg-hezda-green/8 flex items-center justify-center mb-4 mx-auto sm:mx-0">
                  {Icon && (
                    <Icon size={22} weight="fill" className="text-hezda-green" />
                  )}
                </div>
                <h3 className="font-display font-bold text-hezda-slate mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// OUR PROMISE
// ============================================================
function PromiseSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28 bg-hezda-blue overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.06),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-hezda-orange mb-3">
            Commitment
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            {C.PROMISE.headline}
          </h2>
          <p className="text-white/70 leading-relaxed">{C.PROMISE.subtext}</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {C.PROMISE.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-5 mx-auto">
                  {Icon && (
                    <Icon size={28} weight="fill" className="text-white" />
                  )}
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT
// ============================================================
function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-hezda-orange mb-3">
              Who We Are
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-hezda-slate mb-6">
              {C.ABOUT.headline}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              {C.ABOUT.subtext}
            </p>
            {C.ABOUT.body.map((para, i) => (
              <p key={i} className="text-slate-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://picsum.photos/seed/hezda-team/600/750"
                alt="HEZDA Ventures team"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-hezda-orange rounded-2xl hidden lg:flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm text-center leading-tight">
                Est.
                <br />
                2018
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// DELIVERY COVERAGE
// ============================================================
function CoverageSection() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-hezda-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headline={C.COVERAGE.headline}
          subtext={C.COVERAGE.subtext}
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-white rounded-2xl shadow-sm border border-slate-100 p-8 sm:p-12"
        >
          {/* Abstract Nigeria map */}
          <div className="relative w-full max-w-lg mx-auto aspect-[1/1.2] mb-10">
            <svg viewBox="0 0 400 480" className="w-full h-full">
              {/* Simplified Nigeria outline */}
              <path
                d="M200 30 C240 25 280 35 310 60 C340 85 360 110 355 140 C350 170 340 195 330 220 C325 240 335 260 320 280 C305 300 290 320 275 340 C260 360 240 375 220 390 C210 400 195 410 185 420 C175 430 165 435 155 430 C140 420 130 405 120 385 C110 365 105 340 100 320 C95 300 85 285 90 265 C95 245 105 225 115 200 C125 175 130 150 140 125 C150 100 160 75 175 55 C185 40 195 32 200 30Z"
                fill="#0B4EA210"
                stroke="#0B4EA2"
                strokeWidth="1.5"
              />
            </svg>

            {/* Hub markers */}
            {C.COVERAGE.hubs.map((hub, i) => {
              const positions = [
                { top: "22%", left: "48%" }, // Kano
                { top: "72%", left: "22%" }, // Lagos
                { top: "42%", left: "42%" }, // Abuja
                { top: "28%", left: "40%" }, // Kaduna
                { top: "78%", left: "35%" }, // Port Harcourt
                { top: "65%", left: "38%" }, // Onitsha
              ];
              const pos = positions[i];
              return (
                <div
                  key={hub.city}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-default"
                  style={{ top: pos.top, left: pos.left }}
                >
                  <div
                    className={`w-3 h-3 rounded-full ${
                      hub.isHQ
                        ? "bg-hezda-orange ring-4 ring-hezda-orange/20"
                        : "bg-hezda-blue ring-4 ring-hezda-blue/15"
                    }`}
                  />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    <span className="inline-block bg-hezda-slate text-white text-xs font-medium px-2.5 py-1 rounded-lg shadow-lg">
                      {hub.city}
                      {hub.isHQ && " (HQ)"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hub cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {C.COVERAGE.hubs.map((hub) => (
              <div
                key={hub.city}
                className="flex items-center gap-3 p-4 rounded-xl bg-hezda-light border border-slate-100"
              >
                <MapPin
                  size={20}
                  weight="fill"
                  className={
                    hub.isHQ ? "text-hezda-orange" : "text-hezda-blue"
                  }
                />
                <div>
                  <p className="font-semibold text-hezda-slate text-sm">
                    {hub.city}
                    {hub.isHQ && (
                      <span className="ml-1.5 text-[10px] font-bold uppercase text-hezda-orange">
                        HQ
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400">{hub.region}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// TESTIMONIALS
// ============================================================
function TestimonialsSection() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headline={C.TESTIMONIALS.headline}
          subtext={C.TESTIMONIALS.subtext}
        />

        <motion.div
          variants={staggerContainer}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {C.TESTIMONIALS.items.map((item, i) => (
            <motion.div
              key={item.name}
              variants={fadeInUp}
              className="relative bg-hezda-light rounded-2xl p-6 sm:p-8 border border-slate-100"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    size={16}
                    weight="fill"
                    className="text-hezda-orange"
                  />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-hezda-blue/10 flex items-center justify-center text-hezda-blue font-bold text-sm">
                  {item.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-hezda-slate text-sm">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// FAQ
// ============================================================
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 sm:py-28 bg-hezda-light">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader headline="Frequently Asked Questions" subtext="Quick answers to common questions about our services." />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          {C.FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-slate-100 overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-semibold text-hezda-slate pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CaretDown
                    size={20}
                    className="text-slate-400 flex-shrink-0"
                  />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-slate-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// CONTACT
// ============================================================
function ContactSection() {
  const reduce = useReducedMotion();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = useCallback(
    async (_data: ContactFormData) => {
      // Simulate submission
      await new Promise((r) => setTimeout(r, 1200));
      toast.success("Message sent successfully! We will get back to you shortly.");
      reset();
    },
    [reset]
  );

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader headline="Get in Touch" subtext="Ready to work with us? Reach out and let us discuss how we can help your business grow." />

        <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-hezda-blue/8 flex items-center justify-center flex-shrink-0">
                <Phone size={20} weight="fill" className="text-hezda-blue" />
              </div>
              <div>
                <p className="font-semibold text-hezda-slate text-sm">Phone</p>
                <a
                  href={`tel:${C.CONTACT.phone}`}
                  className="text-slate-500 text-sm hover:text-hezda-blue transition-colors"
                >
                  {C.CONTACT.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-hezda-blue/8 flex items-center justify-center flex-shrink-0">
                <Envelope
                  size={20}
                  weight="fill"
                  className="text-hezda-blue"
                />
              </div>
              <div>
                <p className="font-semibold text-hezda-slate text-sm">Email</p>
                <a
                  href={`mailto:${C.CONTACT.email}`}
                  className="text-slate-500 text-sm hover:text-hezda-blue transition-colors"
                >
                  {C.CONTACT.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-hezda-blue/8 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} weight="fill" className="text-hezda-blue" />
              </div>
              <div>
                <p className="font-semibold text-hezda-slate text-sm">Office</p>
                <p className="text-slate-500 text-sm">{C.CONTACT.address}</p>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${C.CONTACT.whatsapp.replace(/\+/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white font-semibold text-sm rounded-full hover:bg-[#1ebe57] transition-all active:scale-[0.98]"
            >
              <WhatsappLogo size={20} weight="fill" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
          >
            <div>
              <label className="block text-sm font-medium text-hezda-slate mb-1.5">
                Full Name
              </label>
              <input
                {...register("name")}
                type="text"
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-hezda-slate placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-hezda-blue/20 focus:border-hezda-blue transition-all"
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-hezda-slate mb-1.5">
                Phone Number
              </label>
              <input
                {...register("phone")}
                type="tel"
                placeholder="+234 or 0..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-hezda-slate placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-hezda-blue/20 focus:border-hezda-blue transition-all"
              />
              {errors.phone && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-hezda-slate mb-1.5">
                Email Address
              </label>
              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-hezda-slate placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-hezda-blue/20 focus:border-hezda-blue transition-all"
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-hezda-slate mb-1.5">
                Message
              </label>
              <textarea
                {...register("message")}
                rows={4}
                placeholder="Tell us about your needs..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-hezda-slate placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-hezda-blue/20 focus:border-hezda-blue transition-all resize-none"
              />
              {errors.message && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 text-sm font-semibold rounded-full bg-hezda-blue text-white hover:bg-hezda-blue/90 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>

          {/* Map */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm h-[400px] lg:h-auto"
          >
            <iframe
              title="HEZDA Ventures Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62456.636899190536!2d8.482953291208165!3d11.999936350000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11ae81b3a5b6b5b5%3A0x5e5e5e5e5e5e5e5e!2sZaria%20Road%2C%20Kano!5e0!3m2!1sen!2sng!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="bg-hezda-slate text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display font-bold text-xl mb-3">
              {C.BRAND_NAME}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Premium retail, sourcing, logistics, and business support across
              Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-semibold text-sm mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {C.FOOTER.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-semibold text-sm mb-4">Services</p>
            <ul className="space-y-2.5">
              {C.FOOTER.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="font-semibold text-sm mb-4">Legal</p>
            <ul className="space-y-2.5">
              {C.FOOTER.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {C.FOOTER.copyright}
          </p>
          <p className="text-xs text-slate-600">
            {C.CONTACT.address}
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// FLOATING ACTIONS
// ============================================================
function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${C.CONTACT.whatsapp.replace(/\+/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <WhatsappLogo size={26} weight="fill" />
      </a>

      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-white border border-slate-200 text-hezda-slate shadow-lg flex items-center justify-center hover:bg-hezda-blue hover:text-white hover:border-hezda-blue active:scale-95 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

// ============================================================
// APP
// ============================================================
export default function App() {
  return (
    <div className="min-h-screen bg-white text-hezda-slate overflow-x-hidden">
      <NavBar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <PromiseSection />
        <AboutSection />
        <CoverageSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
      <Toaster position="top-right" richColors />
    </div>
  );
}
