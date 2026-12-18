import { otherProjects } from '../../content/portfolio';
import { SectionTitle, TextLink } from '../primitives';

/** The smaller projects, two columns of plain rows. */
export function SmallProjects() {
  return (
    <section className="home-sec" aria-labelledby="small-title">
      <div className="home-head">
        <SectionTitle id="small-title">Smaller things I built</SectionTitle>
      </div>
      <ul className="sp">
        {otherProjects.map((p) => (
          <li key={p.id} className="sp-row">
            <div className="sp-top">
              <h3 className="sp-title">{p.title}</h3>
              <span className="sp-year">{p.year}</span>
            </div>
            <p className="sp-blurb">{p.blurb}</p>
            {p.url ? (
              <p className="sp-link">
                <TextLink href={p.url}>View it</TextLink>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
