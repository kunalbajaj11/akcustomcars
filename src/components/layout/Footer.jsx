import { FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { brand } from '../../data/brand';
import { contact } from '../../data/contact';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ak-charcoal footer-ak">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="fw-bold text-white mb-3">{brand.name}</h5>
            <p className="text-secondary small mb-0">
              {brand.shortDescription} Premium finishes and complete modifications under one roof.
            </p>
          </div>
          <div className="col-lg-2 col-6">
            <h6 className="text-uppercase text-white fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled mb-0">
              {quickLinks.map((link) => (
                <li key={link.href} className="mb-2">
                  <a href={link.href} className="text-secondary text-decoration-none small">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-3 col-6">
            <h6 className="text-uppercase text-white fw-semibold mb-3">Contact</h6>
            <ul className="list-unstyled mb-0 small text-secondary">
              <li className="d-flex align-items-center gap-2 mb-2">
                <FaMapMarkerAlt className="text-accent" /> {contact.address}
              </li>
              <li className="mb-2">
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-secondary text-decoration-none d-flex align-items-center gap-2">
                  <FaPhone className="text-accent" /> {contact.phone}
                </a>
              </li>
              <li className="mb-2">
                <a href={`mailto:${contact.email}`} className="text-secondary text-decoration-none d-flex align-items-center gap-2">
                  <FaEnvelope className="text-accent" /> {contact.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="text-uppercase text-white fw-semibold mb-3">Follow Us</h6>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
              aria-label="Instagram"
            >
              <FaInstagram /> @{contact.instagramHandle || contact.instagram.split('/').filter(Boolean).pop() || 'akcustoms'}
            </a>
          </div>
        </div>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-secondary small">
          &copy; {currentYear} {brand.name}. All rights reserved.
          <span className="d-block mt-2">
            Powered by{' '}
            <a
              href="https://stryvon.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary text-decoration-none"
            >
              Stryvon.AI
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
