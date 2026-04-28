import SectionHeading from '../common/SectionHeading';
import { services } from '../../data/services';

const detailIds = ['vinyl-wrap', 'ppf', 'ceramic-coating', 'custom-paint', 'bodykits', 'custom-interiors', 'complete-modifications'];
const detailServices = services.filter((s) => detailIds.includes(s.id));

export default function ServiceDetailsSection() {
  return (
    <section className="section-py bg-ak-dark section-reveal" data-section-reveal>
      <div className="container">
        <SectionHeading
          title="Service Details"
          subtitle="What we offer and why it matters for your build."
        />
        {detailServices.map((service, index) => (
          <div
            key={service.id}
            id={service.anchorId}
            className={`row align-items-center g-5 mb-5 pb-5 border-bottom border-secondary ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
            style={{ scrollMarginTop: '100px' }}
          >
            <div className="col-lg-6">
              <div
                className="ratio ratio-16x9 overflow-hidden card-img-zoom"
                style={{
                  borderRadius: 'var(--ak-radius-lg)',
                  boxShadow: 'var(--ak-shadow-card)',
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="object-fit-cover w-100 h-100"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/800x450/1a1a1a/666?text=AK+Customs';
                  }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold text-white mb-3">{service.title}</h3>
              <p className="text-secondary mb-4">{service.fullDescription}</p>
              <ul className="list-unstyled mb-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="d-flex align-items-center gap-2 mb-2">
                    <span className="text-accent">&#10003;</span>
                    <span className="text-white">{benefit}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-ak">Get a Quote</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
