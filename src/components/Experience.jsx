import { experience } from "../data/experience";
import { SectionHead } from "./About";

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <SectionHead index="02" title="Experience">
        Enterprise systems, integration and engineering leadership across business and
        international teams.
      </SectionHead>

      <ol className="timeline">
        {experience.map((role, i) => (
          <li key={i} className="role reveal">
            <div className="role__meta">
              {role.period && <p className="role__period">{role.period}</p>}
              {role.company && <p className="role__company">{role.company}</p>}
              {role.location && <p className="role__location">{role.location}</p>}
              <ul className="tags role__tags">
                {role.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="role__body card">
              <h3 className="role__title">{role.title || role.headline}</h3>
              {role.title && role.headline && <p className="role__headline">{role.headline}</p>}
              <p className="role__summary">{role.summary}</p>

              <div className="role__groups">
                {role.groups.map((g) => (
                  <div key={g.title} className="role__group">
                    <h4>{g.title}</h4>
                    <ul className="bullets">
                      {g.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
