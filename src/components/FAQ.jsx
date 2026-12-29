import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "What is the starting price of the plots?",
      answer: "The illustrative starting price is ₹24.99 Lakhs."
    },
    {
      id: 2,
      question: "Where is the project located?",
      answer: "The proposed demo location is Aliganj, Lucknow, Uttar Pradesh."
    },
    {
      id: 3,
      question: "What plot sizes are available?",
      answer: "Illustrative plot sizes range from 1000 to 2000 sq. ft."
    },
    {
      id: 4,
      question: "What amenities are available?",
      answer: "The demo project includes parks, wide roads, security, electricity and water facilities."
    },
    {
      id: 5,
      question: "How can I schedule a site visit?",
      answer: "Fill out the enquiry form to request a site visit."
    }
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="section-heading">
        <p>FREQUENTLY ASKED QUESTIONS</p>
        <h2>Have Questions? We're Here to Help.</h2>
      </div>

      <div className="faq-container">
        {faqs.map((item, index) => (
          <div
            className={`faq-item ${
              activeIndex === index ? "faq-active" : ""
            }`}
            key={item.id}
          >
            <button
              className="faq-question"
              onClick={() => handleToggle(index)}
              aria-expanded={activeIndex === index}
            >
              <span>{item.question}</span>

              {activeIndex === index ? <FaMinus /> : <FaPlus />}
            </button>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;