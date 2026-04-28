import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/global.css';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';

import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ServicesSection from './components/sections/ServicesSection';
import ServiceDetailsSection from './components/sections/ServiceDetailsSection';
import GallerySection from './components/sections/GallerySection';
import BeforeAfterSection from './components/sections/BeforeAfterSection';
import ProcessSection from './components/sections/ProcessSection';
import WhyChooseUsSection from './components/sections/WhyChooseUsSection';
import InstagramSection from './components/sections/InstagramSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import FaqSection from './components/sections/FaqSection';
import ContactSection from './components/sections/ContactSection';

const PAGE_TITLE = 'AK Customs | Premium Car Wrap, PPF & Custom Modifications | Gurugram';
const PAGE_DESCRIPTION = 'Premium car wraps, PPF, ceramic coating, paint, bodykits and custom modifications by AK Customs in Gurugram. Transform your car. Define your identity.';

function App() {
  useEffect(() => {
    document.title = PAGE_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', PAGE_DESCRIPTION);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('[data-section-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ServiceDetailsSection />
        <GallerySection />
        <BeforeAfterSection />
        <ProcessSection />
        <WhyChooseUsSection />
        <InstagramSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

export default App;
