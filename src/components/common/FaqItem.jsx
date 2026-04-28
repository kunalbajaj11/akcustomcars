export default function FaqItem({ id, question, answer }) {
  const accordionId = `faq-${id}`;
  const collapseId = `collapse-${id}`;

  return (
    <div className="accordion-item border-0">
      <h3 className="accordion-header">
        <button
          className="accordion-button collapsed bg-transparent text-white py-3"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${collapseId}`}
          aria-expanded="false"
          aria-controls={collapseId}
          id={accordionId}
        >
          {question}
        </button>
      </h3>
      <div
        id={collapseId}
        className="accordion-collapse collapse"
        aria-labelledby={accordionId}
        data-bs-parent="#faqAccordion"
      >
        <div className="accordion-body text-secondary pt-0">
          {answer}
        </div>
      </div>
    </div>
  );
}
