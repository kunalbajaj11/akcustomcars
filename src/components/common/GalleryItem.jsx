import React from 'react';

function GalleryItem({ item, onClick }) {
  const { title, category, image, caption } = item;

  return (
    <div
      className="gallery-card h-100 cursor-pointer"
      role="button"
      tabIndex={0}
      onClick={() => onClick(item)}
      onKeyDown={(e) => e.key === 'Enter' && onClick(item)}
    >
      <div className="gallery-card-image">
        <img
          src={image}
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://placehold.co/600x450/1a1a1a/666?text=Gallery';
          }}
        />
        <div className="gallery-card-overlay">
          <span className="gallery-card-category">{category}</span>
          <h3 className="gallery-card-title">{title}</h3>
        </div>
      </div>
    </div>
  );
}

export default React.memo(GalleryItem);
