import { experience } from '../../content/portfolio';
import { withMarkers } from '../Marker';
import { SectionTitle } from '../primitives';
import { UnfoldLine } from '../UnfoldLine';

/** Every role as a line that unfolds in place. The newest one starts open. */
export function ExperienceLines({ heading = true }: { heading?: boolean }) {
  return (
    <section className="home-sec" {...(heading ? { 'aria-labelledby': 'experience-title' } : { 'aria-label': 'Roles' })}>
      {heading && (
        <div className="home-head">
          <SectionTitle id="experience-title">Experience</SectionTitle>
        </div>
      )}
      <div className="rl">
        {experience.map((role, index) => (
          <UnfoldLine
            key={`${role.company}-${role.period}`}
            title={role.company}
            detail={role.title}
            aside={role.period}
            defaultOpen={index === 0}
            level={heading ? 3 : 2}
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
