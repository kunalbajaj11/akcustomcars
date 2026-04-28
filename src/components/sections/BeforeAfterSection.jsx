import SectionHeading from '../common/SectionHeading';
import { beforeAfterItems } from '../../data/beforeAfter';

export default function BeforeAfterSection() {
  return (
    <section className="section-py bg-ak-dark section-reveal" data-section-reveal>
      <div className="container">
        <SectionHeading
          title="Before & After"
          subtitle="See the transformation. Real builds, real results."
        />
        <div className="row g-4">
          {beforeAfterItems.map((item) => (
            <div key={item.id} className="col-md-6 col-lg-3">
              <div className="card border-0 bg-ak-card overflow-hidden h-100 card-premium">
                <div className="row g-0">
                  <div className="col-6">
                    <div className="position-relative" style={{ aspectRatio: '1' }}>
                      <img
                        src={item.beforeImage}
                        alt={`${item.carName} before`}
                        loading="lazy"
                        className="w-100 h-100 object-fit-cover"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/400x300/2a2a2a/555?text=Before';
                        }}
                      />
                      <span className="position-absolute top-0 start-0 m-2 badge bg-dark">Before</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="position-relative" style={{ aspectRatio: '1' }}>
                      <img
                        src={item.afterImage}
                        alt={`${item.carName} after`}
                        loading="lazy"
                        className="w-100 h-100 object-fit-cover"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/400x300/1a1a1a/888?text=After';
                        }}
                      />
                      <span className="position-absolute top-0 start-0 m-2 badge text-white" style={{ backgroundColor: 'var(--ak-accent)' }}>After</span>
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  <h6 className="fw-bold text-white mb-2">{item.carName}</h6>
                  <div className="d-flex flex-wrap gap-1 mb-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="badge bg-secondary">{tag}</span>
                    ))}
                  </div>
                  <p className="small text-secondary mb-0">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
