import { useState } from "react";
import { Plus } from "./Icons";
import { faqs } from "../data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section" aria-labelledby="faq-heading">
      <div className="container faq-layout">
        <div className="reveal">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-heading">A few useful details.</h2>
          <p className="section-copy">
            For anything more specific, get in touch directly using the details below.
          </p>
        </div>
        <div className="faq-list reveal reveal-delay-1">
          {faqs.map((faq, i) => {
            const expanded = open === i;
            return (
              <article className="faq-item" key={faq.q}>
                <button
                  className="faq-question"
                  type="button"
                  id={`faq-q${i}`}
                  aria-expanded={expanded}
                  aria-controls={`faq-a${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                >
                  {faq.q}
                  <Plus />
                </button>
                <div className="faq-answer" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}>
                  <div>
                    <p>{faq.a}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
