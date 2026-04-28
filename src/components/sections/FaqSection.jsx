import SectionHeading from '../common/SectionHeading';
import FaqItem from '../common/FaqItem';
import AnimatedSection from '../common/AnimatedSection';
import { faqItems } from '../../data/faq';

export default function FaqSection() {
  return (
    <section id="faq" className="section-py bg-ak-charcoal">
      <AnimatedSection animation="fadeUp">
        <div className="container">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions about our services and process."
        />
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="accordion accordion-ak" id="faqAccordion">
              {faqItems.map((item) => (
                <FaqItem
                  key={item.id}
                  id={item.id}
                  question={item.question}
                  answer={item.answer}
                />
              ))}
            </div>
          </div>
        </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
