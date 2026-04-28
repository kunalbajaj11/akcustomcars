import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaWhatsapp, FaPhone, FaInstagram } from 'react-icons/fa';
import { brand } from '../../data/brand';
import { contact } from '../../data/contact';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark fixed-top navbar-ak ${scrolled ? 'navbar-scrolled' : ''}`}
      style={{ backgroundColor: scrolled ? undefined : 'transparent' }}
    >
      <div className="container">
        <a className="navbar-brand d-flex align-items-center" href="#hero" onClick={handleLinkClick}>
          <img src={brand.logo} alt={brand.name} className="navbar-logo" />
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            {navLinks.map((link) => (
              <li key={link.href} className="nav-item">
                <a
                  className="nav-link text-white text-uppercase fw-semibold"
                  href={link.href}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-item d-flex flex-wrap gap-2 mt-2 mt-lg-0">
              <a
                className="btn btn-sm btn-ak-outline d-inline-flex align-items-center gap-1"
                href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp /> WhatsApp
              </a>
              <a
                className="btn btn-sm btn-ak d-inline-flex align-items-center gap-1"
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                aria-label="Call"
              >
                <FaPhone /> Call
              </a>
              <a
                className="btn btn-sm btn-outline-light d-inline-flex align-items-center gap-1"
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
