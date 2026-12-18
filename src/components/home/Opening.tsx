import { facts, profile, RESUME_URL } from '../../content/portfolio';
import { Marker } from '../Marker';
import { ButtonLink } from '../primitives';

/** Statement, lede, actions and a fact table. The first thing a recruiter sees. */
export function Opening() {
  return (
    <section className="open" aria-labelledby="home-title">
      <h1 id="home-title" className="open-title">
        <span className="open-line">
          <span style={{ ['--i' as string]: 0 }}>Software engineer.</span>
        </span>
        <span className="open-line">
          <span style={{ ['--i' as string]: 1 }}>Fanatics intern.</span>
        </span>
        <span className="open-line">
          <span style={{ ['--i' as string]: 2 }}>
            Graduating <Marker>May 2027</Marker>.
          </span>
        </span>
      </h1>

      <div className="open-cols">
        <div className="open-copy">
          <p className="open-lede">
            This past summer I built Product Builder’s first API and an AI assistant at Fanatics. I’m
            looking for SWE internships and new grad roles.
          </p>
          <div id="opening-actions" className="open-actions">
            <ButtonLink to={RESUME_URL} variant="primary">
              Open my résumé
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
              Email me
            </ButtonLink>
            <ButtonLink href={profile.linkedin} variant="secondary">
              LinkedIn
            </ButtonLink>
          </div>
        </div>

        <dl className="open-facts">
          {facts.map((fact) => (
            <div key={fact.key} className="open-fact">
              <dt>{fact.key}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
