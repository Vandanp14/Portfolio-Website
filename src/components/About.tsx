import { education } from '../content/portfolio';
import { SectionTitle, Wide } from './primitives';
import { AboutBlock } from './home/AboutBlock';
import { ToolPicker } from './home/ToolPicker';
import { unusedSkills } from '../lib/toolUses';

/** /about: the about block, school and coursework, then the tool picker. */
export function About() {
  return (
    <>
      <AboutBlock heading={false} />

      <section className="home-sec" aria-labelledby="about-education">
        <div className="home-head">
          <SectionTitle id="about-education">Education</SectionTitle>
        </div>
        <div className="rl">
          <div className="ab-row">
            <h3 className="ab-title">{education.institution}</h3>
            <p className="ab-meta">
              {education.degree} · {education.location} · {education.graduation}
            </p>
            <p className="ab-note">Coursework: {education.courses.join(', ')}.</p>
          </div>
        </div>
      </section>

      <ToolPicker />
      <Wide>
        <p className="ab-also">Also: {unusedSkills().join(', ')}.</p>
      </Wide>
    </>
  );
}
