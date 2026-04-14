function FAQ({ text }) {
  return (
    <section className="mb-5">
      <h2 className="text-center mb-4">FAQ</h2>

      <div className="accordion" id="faqAccordion">
        {text?.split("|").map((item, i) => {
          const [q, a] = item.split(":");

          return (
            <div className="accordion-item" key={i}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq${i}`}
                >
                  {q}
                </button>
              </h2>

              <div
                id={`faq${i}`}
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{a}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FAQ;