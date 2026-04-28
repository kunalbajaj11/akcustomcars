import { motion } from 'framer-motion';

export default function LightboxModal({ item, onClose }) {
  if (!item) return null;

  const { title, category, image, caption } = item;

  return (
    <motion.div
        className="modal fade show d-block lightbox-backdrop position-fixed top-0 start-0 w-100 h-100"
        style={{ zIndex: 1060 }}
        tabIndex={-1}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Gallery image"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <motion.div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="lightbox-content-inner text-center" style={{ maxWidth: '90vw' }}>
            <div className="d-flex justify-content-end mb-2">
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Close"
                onClick={onClose}
              />
            </div>
            <img
              src={image}
              alt={title}
              className="img-fluid rounded shadow"
              style={{ maxHeight: '75vh', objectFit: 'contain' }}
              onError={(e) => {
                e.target.src = 'https://placehold.co/800x600/1a1a1a/666?text=Gallery';
              }}
            />
            <div className="text-white mt-3">
              <span className="badge bg-secondary me-2">{category}</span>
              <h5 className="mt-2 mb-0">{title}</h5>
              {caption && <p className="text-secondary small mb-0 mt-1">{caption}</p>}
            </div>
          </div>
        </motion.div>
      </motion.div>
  );
}
