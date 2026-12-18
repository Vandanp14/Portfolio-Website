import { Fragment } from 'react';
import { experience } from '../../content/portfolio';
import { Marker } from '../Marker';
import { SectionTitle } from '../primitives';
import { UnfoldLine } from '../UnfoldLine';

/** Wraps each number, percentage and "ms" figure in a Marker. */
function withMarkers(text: string) {
  return text.split(/((?<![\w.])\d+(?:,\d{3})*(?:\.\d+)?(?: ?(?:%|ms))?)/g).map((part, i) =>
    i % 2 === 1 ? <Marker key={i}>{part}</Marker> : <Fragment key={i}>{part}</Fragment>,
  );
}

/** Every role as a line that unfolds in place. The newest one starts open. */
export function ExperienceLines() {
  return (
    <section className="home-sec" aria-labelledby="experience-title">
      <div className="home-head">
        <SectionTitle id="experience-title">Experience</SectionTitle>
      </div>
      <div className="rl">
        {experience.map((role, index) => (
          <UnfoldLine
            key={`${role.company}-${role.period}`}
            title={role.company}
            detail={role.title}
            aside={role.period}
            defaultOpen={index === 0}
          >
            <div className="xp-body">
              <p className="xp-summary">{role.summary}</p>
              <ul className="xp-list">
                {role.highlights.map((h) => (
                  <li key={h}>{withMarkers(h)}</li>
                ))}
              </ul>
              <p className="xp-stack">{role.stack.join(', ')}</p>
            </div>
          </UnfoldLine>
        ))}
      </div>
    </section>
  );
}
