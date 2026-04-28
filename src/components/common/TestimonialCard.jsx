import { FaStar } from 'react-icons/fa';

export default function TestimonialCard({ name, car, rating, review }) {
  return (
    <div className="card border-0 bg-ak-card h-100 p-4 card-step">
      <div className="d-flex gap-1 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar
            key={i}
            className={i < rating ? 'text-warning' : 'text-secondary'}
            size={14}
          />
        ))}
      </div>
      <p className="text-secondary small mb-3 flex-grow-1">&ldquo;{review}&rdquo;</p>
      <div>
        <strong className="text-white">{name}</strong>
        <span className="text-secondary small ms-2">— {car}</span>
      </div>
    </div>
  );
}
