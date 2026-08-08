import { experiences } from "../data";

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <div className="container experience-layout">
        <div className="experience-side reveal">
          <p className="eyebrow">Career path</p>
          <h2 id="experience-heading">Experience built around people and operations.</h2>
          <p className="section-copy">
            From customer service and digital records to API integrations and AI website support, each role has added
            practical context to Mohammed's technical work.
          </p>
        </div>
        <div className="experience-list">
          {experiences.map((exp) => (
            <article className="experience-item reveal" key={exp.title + exp.date}>
              <span className="experience-date">{exp.date}</span>
              <h3>{exp.title}</h3>
              <p className="company">{exp.company}</p>
              <p>{exp.summary}</p>
              <ul className="responsibilities">
                {exp.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
