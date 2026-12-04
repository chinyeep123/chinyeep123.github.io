import { profile, glance, industries } from "../data/profile";
import { projects } from "../data/projects";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <div id="top" className="band-dark hero-band">
      <div className="hero-band__decor" aria-hidden="true" />

      <section className="hero container">
        <div className="hero__main">
          <p className="kicker reveal">
            {profile.role} <span className="kicker__sep" /> {profile.specialty}
          </p>
          <h1 className="hero__title reveal">
            {first} <em>{rest.join(" ")}</em>
          </h1>
          <p className="hero__lede reveal">{profile.tagline}</p>

          <div className="hero__cta reveal">
            <a href="#experience" className="btn btn--primary">
              View experience
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact me
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="link-arrow">
              Download résumé ↗
            </a>
          </div>

          <dl className="hero__stats reveal">
            <div>
              <dt>{projects.length}+</dt>
              <dd>Projects delivered</dd>
            </div>
            <div>
              <dt>4</dt>
              <dd>Countries collaborated</dd>
            </div>
            <div>
              <dt>9</dt>
              <dd>Business systems led</dd>
            </div>
          </dl>
        </div>

        <aside className="glance card reveal" aria-label="At a glance">
          <div className="glance__head">
            <span className="monogram">PW</span>
            <div>
              <p className="glance__name">{profile.name}</p>
              <p className="glance__role">{profile.role}</p>
            </div>
          </div>
          <dl className="glance__list">
            {glance.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <div className="industries container reveal">
        <p className="industries__label">Experience across</p>
        <ul className="industries__list">
          {industries.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
