import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from '../common/ServiceCard';
import { services } from '../../data/services';
import { staggerContainer, staggerItem } from '../../utils/animations';

export default function ServicesSection() {
  return (
    <section id="services" className="section-py bg-ak-charcoal">
      <div className="container">
        <SectionHeading
          title="Our Services"
          subtitle="From vinyl wrap and PPF to custom paint, bodykits, and complete builds—all under one roof."
        />
        <motion.div
          className="row g-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="col-md-6 col-lg-4"
              variants={staggerItem}
            >
              <ServiceCard
                title={service.title}
                shortDescription={service.shortDescription}
                image={service.image}
                anchorId={service.anchorId}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
