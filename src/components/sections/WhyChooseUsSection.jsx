import { FaStar, FaCog, FaPaintBrush, FaShieldAlt, FaUsers, FaCheckCircle } from 'react-icons/fa';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';
import { whyChooseUsItems } from '../../data/whyChooseUs';

const iconMap = {
  star: FaStar,
  gear: FaCog,
  brush: FaPaintBrush,
  shield: FaShieldAlt,
  people: FaUsers,
  check: FaCheckCircle,
};

export default function WhyChooseUsSection() {
  return (
    <section className="section-py bg-ak-dark">
      <AnimatedSection animation="fadeUp">
        <div className="container">
        <SectionHeading
          title="Why Choose AK Customs"
          subtitle="Premium quality, custom solutions, and a team that cares about your build."
        />
        <div className="row g-4">
          {whyChooseUsItems.map((item) => {
            const Icon = iconMap[item.icon] || FaCheckCircle;
            return (
              <div key={item.id} className="col-md-6 col-lg-4">
                <div className="card border-0 bg-ak-card h-100 p-4 card-step">
                  <div className="text-accent mb-3">
                    <Icon size={28} />
                  </div>
                  <h5 className="fw-bold text-white mb-2">{item.title}</h5>
                  <p className="text-secondary small mb-0">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
