// ========================================
// FAQ.jsx - Frequently Asked Questions
// ========================================
// This section shows questions that expand/collapse when clicked.
// This is called an "accordion" pattern.
//
// We use useState to track which question is currently open.
// Only ONE question can be open at a time (clicking another closes the first).

import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal';
// react-icons for the chevron icon
import { FaChevronDown } from 'react-icons/fa'
import './FAQ.css'

function FAQ() {
  // Activate scroll reveal
  useScrollReveal('.section-header, .faq-item, .faq-cta')

  // ========================================
  // State: Which FAQ is Open?
  // ========================================
  // activeId stores the ID of the currently open FAQ item.
  // null means nothing is open.
  // When user clicks a question, we set activeId to that item's ID.
  // If they click the same question again, we set it back to null (close it).

  const [activeId, setActiveId] = useState(null)

  // ========================================
  // Toggle Function
  // ========================================
  // This function handles clicks on FAQ questions.
  // If clicked item is already open, close it (set to null).
  // Otherwise, open it and close any other open item.

  const toggleFAQ = (id) => {
    if (activeId === id) {
      setActiveId(null)  // Close if already open
    } else {
      setActiveId(id)    // Open this one, closing others
    }
  }

  // FAQ data array
  const faqs = [
    {
      id: 1,
      question: 'How far in advance should I book a session?',
      answer: 'I recommend booking at least 4-6 weeks in advance for portrait sessions and 3-6 months for weddings and large events. This ensures we have ample time for planning and preparation to create the best possible results.'
    },
    {
      id: 2,
      question: 'What is included in your photography packages?',
      answer: 'All packages include a pre-shoot consultation, the photography session itself, professional editing of all selected images, and high-resolution digital files. Premium packages also include prints, albums, and extended coverage.'
    },
    {
      id: 3,
      question: 'Do you travel for destination shoots?',
      answer: "Absolutely! I love traveling for photography projects. Destination shoots can be arranged worldwide with travel expenses added to the package. Let's discuss your vision and location ideas."
    },
    {
      id: 4,
      question: 'How long does it take to receive the final images?',
      answer: 'Portrait sessions are typically delivered within 2-3 weeks. Weddings and larger events take 4-6 weeks. Rush delivery is available for an additional fee if you need your images sooner.'
    },
    {
      id: 5,
      question: 'Can I request specific editing styles?',
      answer: "Yes! During our consultation, we'll discuss your preferred aesthetic. Whether you love light and airy, moody and dramatic, or classic editorial styles, I can tailor the editing to match your vision."
    }
  ]

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Common Questions</span>
          <h2 className="section-title">
            <span className="title-bold">Frequently</span>
            <span className="title-italic">Asked</span>
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              // Add 'active' class if this FAQ is currently open
              className={`faq-item ${activeId === faq.id ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(faq.id)}
              >
                <span>{faq.question}</span>
                {/* Chevron icon that rotates when active */}
                <span className="faq-icon">
                  <FaChevronDown />
                </span>
              </button>
              {/* Answer container - height animates via CSS max-height */}
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action at bottom */}
        <div className="faq-cta">
          <p className="cta-text">Still have questions?</p>
          <a href="#contact" className="btn-cta">Get in Touch</a>
        </div>
      </div>
    </section>
  )
}

export default FAQ
