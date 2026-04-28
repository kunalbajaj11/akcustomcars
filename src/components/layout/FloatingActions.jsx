import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { contact } from '../../data/contact';

const whatsappUrl = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(contact.whatsappMessage)}`;
const telUrl = `tel:${contact.phone.replace(/\s/g, '')}`;

export default function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Quick contact">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <FaWhatsapp size={26} />
      </a>
      <a
        href={telUrl}
        className="btn-call"
        aria-label="Call"
        title="Call"
      >
        <FaPhone size={22} />
      </a>
    </div>
  );
}
