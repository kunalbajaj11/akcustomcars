import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';
import { brand } from '../../data/brand';

export default function AboutSection() {
  return (
    <section id="about" className="section-py bg-ak-dark">
      <AnimatedSection animation="fadeUp">
        <div className="container">
        <SectionHeading
          title="About AK Customs"
          subtitle="Premium one-stop customization for enthusiasts who demand the best."
        />
        <div className="row align-items-center g-5">
          <div className="col-lg-6 order-lg-2">
            {/* Replace with real AK Customs asset: /images/about.jpg */}
            <div
              className="ratio ratio-16x9 overflow-hidden"
              style={{
                borderRadius: 'var(--ak-radius-lg)',
                boxShadow: 'var(--ak-shadow-card)',
                backgroundImage: 'url(/images/about.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <img
                src="/images/about.jpg"
                alt="AK Customs workshop"
                loading="lazy"
                className="object-fit-cover w-100 h-100"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background = 'var(--ak-bg-card)';
                }}
              />
            </div>
          </div>
          <div className="col-lg-6 order-lg-1">
            <h3 className="fw-bold text-white mb-4">{brand.aboutHeadline}</h3>
            <p className="text-secondary mb-4">{brand.aboutCopy}</p>
            <ul className="list-unstyled mb-0">
              {brand.highlights.map((item) => (
                <li key={item} className="d-flex align-items-start gap-2 mb-3">
                  <span className="text-accent mt-1">&#10003;</span>
                  <span className="text-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
