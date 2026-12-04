import { skillGroups } from "../data/profile";
import { SectionHead } from "./About";

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <SectionHead index="04" title="Skills">
        Technologies and practices I use to design, build and run enterprise systems.
      </SectionHead>
      <div className="skills">
        {skillGroups.map((g, i) => (
          <div key={g.title} className="skills__group card reveal" style={{ "--d": `${i * 80}ms` }}>
            <h3>{g.title}</h3>
            <ul className="tags tags--lg">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
