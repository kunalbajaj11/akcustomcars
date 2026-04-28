import { useState } from 'react';
import SectionHeading from '../common/SectionHeading';
import TestimonialCard from '../common/TestimonialCard';
import AnimatedSection from '../common/AnimatedSection';
import { testimonials } from '../../data/testimonials';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section-py bg-ak-dark">
      <AnimatedSection animation="fadeUp">
        <div className="container">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Real feedback from car enthusiasts who chose AK Customs."
        />
        <div className="row g-4 d-none d-md-flex">
          {testimonials.map((t) => (
            <div key={t.id} className="col-md-6 col-lg-4">
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>
        <div className="d-md-none">
          <TestimonialCard {...testimonials[activeIndex]} />
          <div className="d-flex justify-content-center gap-2 mt-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`btn btn-sm rounded-pill ${i === activeIndex ? 'btn-ak' : 'btn-outline-secondary'}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
