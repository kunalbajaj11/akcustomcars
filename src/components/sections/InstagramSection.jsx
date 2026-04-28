import SectionHeading from '../common/SectionHeading';
import { instagramPosts, instagramHandle } from '../../data/instagram';
import { contact } from '../../data/contact';

export default function InstagramSection() {
  return (
    <section className="section-py bg-ak-charcoal section-reveal" data-section-reveal>
      <div className="container">
        <SectionHeading
          title="Follow Our Journey"
          subtitle="Latest builds and behind-the-scenes on Instagram."
        />
        <div className="row g-3">
          {instagramPosts.map((post) => (
            <div key={post.id} className="col-6 col-md-4">
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none d-block rounded overflow-hidden card-img-zoom position-relative"
                style={{ aspectRatio: '1' }}
              >
                {/* Replace with real Instagram image when available */}
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="w-100 h-100 object-fit-cover"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/400x400/1a1a1a/666?text=IG';
                  }}
                />
                <div className="position-absolute bottom-0 start-0 end-0 p-2 overlay-card text-white small">
                  {post.caption}
                </div>
              </a>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ak-outline"
          >
            Follow @{instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
