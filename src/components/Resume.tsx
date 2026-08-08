import { Download } from "./Icons";

export default function Resume() {
  return (
    <section className="section" aria-labelledby="resume-heading">
      <div className="container reveal">
        <div className="resume-callout">
          <p className="eyebrow">Resume</p>
          <h2 id="resume-heading">Want the complete picture?</h2>
          <p>Download Mohammed's resume for the full experience history, education, and skills summary.</p>
          <div className="hero-actions">
            <a className="button-primary" href="resume.pdf" download>
              Download Resume <Download />
            </a>
            <a className="button-ghost" href="#experience">
              View Experience
            </a>
          </div>
          <small className="resume-note">
            Resume download links to resume.pdf. Add the supplied PDF file to this site's root before publishing.
          </small>
        </div>
      </div>
    </section>
  );
}
