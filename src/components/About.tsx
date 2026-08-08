import { Check, Download } from "./Icons";

const highlights = [
  "Client-focused technical service",
  "Clear process documentation",
  "Cross-team coordination",
  "Adaptable operational support",
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container about-layout">
        <div className="about-visual reveal">
          <span className="visual-cross" aria-hidden="true">
            +
          </span>
          <img
            className="about-image"
            src="/images/workstation.jpg"
            width={1000}
            height={1250}
            alt="Computer workstation representing technical support and digital operations"
            loading="lazy"
          />
          <div className="visual-label">
            <strong>04+</strong>
            <span>
              Years of professional
              <br />
              experience
            </span>
          </div>
        </div>
        <div className="about-body reveal reveal-delay-1">
          <p className="eyebrow">About me</p>
          <h2 id="about-heading">Reliable support for the systems people depend on.</h2>
          <p className="section-copy">
            Mohammed Arshad is an IT professional with hands-on experience across technical support, API integration,
            AI-powered website support, front-desk operations, and sales. His work sits where day-to-day operations meet
            the technical detail required to keep them running smoothly.
          </p>
          <p className="section-copy">
            He approaches issues with practical troubleshooting, clear communication, and close coordination with
            clients and development teams. The goal is straightforward: make the next step easier for the person who
            needs help.
          </p>
          <ul className="about-list">
            {highlights.map((h) => (
              <li key={h}>
                <Check />
                {h}
              </li>
            ))}
          </ul>
          <a className="text-link" href="resume.pdf" download>
            Download resume <Download />
          </a>
        </div>
      </div>
    </section>
  );
}
