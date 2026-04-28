export default function SectionHeading({ title, subtitle, className = '' }) {
  return (
    <div className={`text-center mb-5 pb-2 ${className}`}>
      <h2 className="section-title text-white mb-0">{title}</h2>
      <span className="section-title-accent" aria-hidden />
      {subtitle && <p className="section-subtitle text-secondary mt-3 mb-0 mx-auto">{subtitle}</p>}
    </div>
  );
}
