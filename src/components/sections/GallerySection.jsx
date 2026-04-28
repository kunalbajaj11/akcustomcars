import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import GalleryItem from '../common/GalleryItem';
import LightboxModal from '../common/LightboxModal';
import { galleryItems, galleryFilters } from '../../data/gallery';

const itemTransition = { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] };

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="gallery" className="section-py bg-ak-charcoal">
      <div className="container">
        <SectionHeading
          title="Featured Builds"
          subtitle="A selection of our recent work. Filter by category or browse all."
        />
        <motion.div
          className="d-flex flex-wrap justify-content-center gap-2 mb-5"
          layout
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {galleryFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`btn gallery-filter-btn ${activeFilter === filter.id ? 'btn-ak gallery-filter-btn-active' : 'btn-outline-secondary'}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>
        <motion.div
          className="gallery-grid"
          layout
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={itemTransition}
              >
                <GalleryItem item={item} onClick={setLightboxItem} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>
        {lightboxItem && (
          <LightboxModal
            key="lightbox"
            item={lightboxItem}
            onClose={() => setLightboxItem(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
