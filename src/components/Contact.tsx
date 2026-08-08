import { useState, type FormEvent } from "react";
import { ArrowRight } from "./Icons";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Record<string, boolean>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  const validate = (form: HTMLFormElement): Errors => {
    const next: Errors = {};
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const projectType = (form.elements.namedItem("project-type") as HTMLSelectElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    if (!name) next.name = true;
    if (!emailPattern.test(email)) next.email = true;
    if (!projectType) next["project-type"] = true;
    if (!message) next.message = true;
    return next;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(e.currentTarget);
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("Please review the highlighted fields before preparing your inquiry.");
      const firstKey = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(firstKey) as HTMLElement | null)?.focus();
      return;
    }
    setStatus(
      "Your inquiry is ready. Connect this form to Formspree, Web3Forms, SMTP, or a custom backend to send it."
    );
  };

  const fieldClass = (key: string) => `field${errors[key] ? " invalid" : ""}`;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-layout">
        <div className="contact-lead reveal">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">Let's build something great together.</h2>
          <p>
            Need technical support, integration help, or reliable coordination around a digital product? Start the
            conversation directly.
          </p>
          <ul className="contact-details">
            <li>
              <span>Email</span>
              <a href="mailto:mohammedarsahad90421@gmail.com">mohammedarsahad90421@gmail.com</a>
            </li>
            <li>
              <span>Phone</span>
              <a href="tel:+917400649699">+91 7400649699</a>
            </li>
            <li>
              <span>Location</span>
              <strong>
                Koshta Mohalla, Garha,
                <br />
                Jabalpur, India
              </strong>
            </li>
            <li>
              <span>Languages</span>
              <strong>Hindi &amp; English</strong>
            </li>
          </ul>
        </div>
        <form className="contact-form reveal reveal-delay-1" noValidate onSubmit={onSubmit} aria-describedby="form-disclosure">
          <div className="form-row">
            <div className={fieldClass("name")}>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" placeholder="Name" />
              <span className="field-error">Please enter your name.</span>
            </div>
            <div className={fieldClass("email")}>
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              <span className="field-error">Please enter a valid email address.</span>
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="phone">
                Phone <em>(optional)</em>
              </label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" />
              <span className="field-error"></span>
            </div>
            <div className={fieldClass("project-type")}>
              <label htmlFor="project-type">How can I help?</label>
              <select id="project-type" name="project-type" defaultValue="">
                <option value="">Select an option</option>
                <option>IT Technical Support</option>
                <option>API Integration Support</option>
                <option>AI Website Support</option>
                <option>Technical Documentation</option>
                <option>Other</option>
              </select>
              <span className="field-error">Please select an option.</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor="budget">
              Budget <em>(optional)</em>
            </label>
            <select id="budget" name="budget" defaultValue="">
              <option value="">Select a range or leave blank</option>
              <option>To be discussed</option>
              <option>Under INR 10,000</option>
              <option>INR 10,000 - 25,000</option>
              <option>Above INR 25,000</option>
            </select>
            <span className="field-error"></span>
          </div>
          <div className={fieldClass("message")}>
            <label htmlFor="message">Tell me about your needs</label>
            <textarea id="message" name="message" placeholder="A little context helps..."></textarea>
            <span className="field-error">Please include a short message.</span>
          </div>
          <button className="button-primary" type="submit">
            Prepare inquiry <ArrowRight />
          </button>
          <p className={`form-status${status ? " show" : ""}`} role="status" aria-live="polite">
            {status}
          </p>
          <p className="form-disclosure" id="form-disclosure">
            This form validates your inquiry in the browser but does not send email without a backend endpoint. Connect
            Formspree, Web3Forms, SMTP, or a custom backend before publishing.
          </p>
        </form>
      </div>
    </section>
  );
}
