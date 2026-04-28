import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';
import { contact } from '../../data/contact';
import { services } from '../../data/services';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carModel: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-py bg-ak-dark">
      <AnimatedSection animation="fadeUp">
        <div className="container">
        <SectionHeading
          title="Get In Touch"
          subtitle="Share your car and idea. We'll get back with a recommendation and quote."
        />
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="mb-4">
              <h5 className="fw-bold text-white mb-3">Workshop Info</h5>
              <ul className="list-unstyled text-secondary">
                <li className="d-flex align-items-start gap-2 mb-3">
                  <FaMapMarkerAlt className="text-accent mt-1" />
                  <span>{contact.address}</span>
                </li>
                <li className="mb-3">
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-secondary text-decoration-none d-flex align-items-center gap-2">
                    <FaPhone className="text-accent" /> {contact.phone}
                  </a>
                </li>
                <li className="mb-3">
                  <a href={`mailto:${contact.email}`} className="text-secondary text-decoration-none d-flex align-items-center gap-2">
                    <FaEnvelope className="text-accent" /> {contact.email}
                  </a>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <FaClock className="text-accent" /> {contact.workingHours}
                </li>
              </ul>
            </div>
            <div className="rounded overflow-hidden bg-ak-card" style={{ height: 220 }}>
              <iframe
                title="AK Customs location"
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={contact.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-secondary btn-sm mt-2"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="col-lg-7">
            {submitted ? (
              <div className="alert alert-success border-0">
                Thank you! We have received your inquiry and will get back to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-ak-card p-4 rounded border border-secondary border-opacity-25">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label text-white">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control form-control-ak"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="phone" className="form-label text-white">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="form-control form-control-ak"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label text-white">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control form-control-ak"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="carModel" className="form-label text-white">Car Model</label>
                    <input
                      type="text"
                      id="carModel"
                      name="carModel"
                      className="form-control form-control-ak"
                      value={formData.carModel}
                      onChange={handleChange}
                      placeholder="e.g. BMW M4"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="service" className="form-label text-white">Service Interested In</label>
                    <select
                      id="service"
                      name="service"
                      className="form-select form-select-ak"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="">Select service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label text-white">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-control form-control-ak"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your car and what you have in mind..."
                    />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-ak px-4">Send Inquiry</button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
