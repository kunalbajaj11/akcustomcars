import { FaComments, FaClipboardList, FaPalette, FaWrench, FaKey } from 'react-icons/fa';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';
import { processSteps } from '../../data/process';

const icons = {
  chat: FaComments,
  clipboard: FaClipboardList,
  palette: FaPalette,
  wrench: FaWrench,
  key: FaKey,
};

export default function ProcessSection() {
  return (
    <section className="section-py bg-ak-charcoal">
      <AnimatedSection animation="fadeUp">
        <div className="container">
        <SectionHeading
          title="How It Works"
          subtitle="From your idea to the reveal—simple, transparent, and professional."
        />
        <div className="row g-4">
          {processSteps.map((step, index) => {
            const Icon = icons[step.icon] || FaWrench;
            return (
              <div key={step.step} className="col-md-6 col-lg-4 col-xl">
                <div className="card border-0 bg-ak-card h-100 p-4 text-center card-step">
                  <div className="rounded-circle bg-accent d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 56, height: 56 }}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <span className="small text-accent fw-bold">Step {step.step}</span>
                  <h5 className="fw-bold text-white mt-2 mb-2">{step.title}</h5>
                  <p className="text-secondary small mb-0">{step.description}</p>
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
