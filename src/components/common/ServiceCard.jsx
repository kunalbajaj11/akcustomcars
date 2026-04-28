import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

function ServiceCard({ title, shortDescription, image, anchorId }) {
  return (
    <motion.div
      className="service-card h-100 d-flex flex-column"
      initial={false}
      whileHover={{
        scale: 1.03,
        y: -8,
        transition: { duration: 0.35, ease: 'easeOut' },
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <a href={`#${anchorId}`} className="text-decoration-none text-reset d-flex flex-column flex-grow-1">
        <div className="service-card-image">
          <img
            src={image}
            alt={title}
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://placehold.co/600x400/1a1a1a/666?text=AK+Customs';
            }}
          />
          <div className="service-card-overlay" aria-hidden />
        </div>
        <div className="service-card-body flex-grow-1 d-flex flex-column">
          <h3 className="service-card-title text-white">{title}</h3>
          <p className="service-card-desc mb-auto">{shortDescription}</p>
          <span className="service-card-cta mt-2">
            Explore Service <FaArrowRight size={12} />
          </span>
        </div>
      </a>
    </motion.div>
  );
}

export default React.memo(ServiceCard);
