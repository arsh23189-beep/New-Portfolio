import { skillCategories } from "../data";

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-heading">
      <div className="container skills-layout">
        <div className="skills-statement reveal">
          <p className="eyebrow">Capabilities</p>
          <h2 id="skills-heading">Technical work, translated into dependable support.</h2>
          <p className="section-copy">
            A practical skill set built from supporting people, systems, records, and the coordination in between.
          </p>
        </div>
        <div className="skill-categories reveal reveal-delay-1">
          {skillCategories.map((cat) => (
            <article className="skill-category" key={cat.number}>
              <span className="category-number">{cat.number}</span>
              <h3>{cat.title}</h3>
              <div className="skill-tags">
                {cat.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
