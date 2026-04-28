import { FaWhatsapp, FaInstagram, FaChevronDown } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { brand } from '../../data/brand';
import { contact } from '../../data/contact';
import { fadeUp, staggerContainer, staggerItem, scaleIn } from '../../utils/animations';

const whatsappUrl = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(contact.whatsappMessage)}`;

const heroChips = [
  'Wrap Specialists',
  'Premium PPF',
  'Full Custom Mods',
  'Gurugram Workshop',
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-section position-relative min-vh-100 d-flex align-items-center justify-content-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background layer: replace /images/hero.jpg with real premium automotive asset */}
      <div
        className="hero-bg position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundImage: 'url(/images/hero.jpg), linear-gradient(135deg, #111111 0%, #0A0A0A 100%)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Dark overlay for cinematic depth */}
      <div className="hero-overlay-dark position-absolute top-0 start-0 w-100 h-100" aria-hidden />
      {/* Subtle radial accent glow at center */}
      <div className="hero-overlay-radial position-absolute top-0 start-0 w-100 h-100" aria-hidden />
      {/* Vignette toward edges */}
      <div className="hero-overlay-vignette position-absolute top-0 start-0 w-100 h-100" aria-hidden />

      {/* Content: centered horizontally, slightly above vertical center */}
      <div className="hero-content-wrapper position-relative w-100 d-flex flex-column align-items-center justify-content-center">
        <motion.div
          className="hero-content container text-center py-5 px-3"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          {/* Headline: fadeUp */}
          <motion.h1
            className="hero-headline-xl text-uppercase"
            variants={fadeUp}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {brand.tagline}
          </motion.h1>
          {/* Subtext: fadeUp with delay */}
          <motion.p
            className="hero-subline-lg mx-auto"
            variants={fadeUp}
            transition={{ delay: 0.12, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {brand.shortDescription}
          </motion.p>
          {/* CTA buttons: scaleIn */}
          <motion.div
            className="hero-ctas d-flex flex-wrap justify-content-center gap-3 mb-4 mb-md-5"
            variants={scaleIn}
            transition={{ delay: 0.28, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <a href="#contact" className="btn btn-lg btn-ak px-4 py-3">
              Get Quote
            </a>
            <a href="#services" className="btn btn-lg btn-ak-outline px-4 py-3">
              View Services
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg btn-ak-outline px-4 py-3 d-inline-flex align-items-center gap-2"
            >
              <FaInstagram size={18} /> Instagram
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg btn-success px-4 py-3 d-inline-flex align-items-center gap-2"
            >
              <FaWhatsapp size={18} /> WhatsApp
            </a>
          </motion.div>
          {/* Feature chips: stagger animation (runs after buttons via parent stagger) */}
          <motion.div
            className="hero-chips d-flex flex-wrap justify-content-center gap-2 gap-md-3"
            variants={staggerContainer}
          >
            {heroChips.map((label) => (
              <motion.span
                key={label}
                className="hero-stat-chip"
                variants={staggerItem}
              >
                {label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator: subtle motion */}
      <motion.div
        className="hero-scroll-indicator"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
        aria-hidden
      >
        <span className="hero-scroll-line" />
        <span className="hero-scroll-arrow d-flex align-items-center gap-1">
          <FaChevronDown size={10} /> SCROLL
        </span>
      </motion.div>
    </section>
  );
}
