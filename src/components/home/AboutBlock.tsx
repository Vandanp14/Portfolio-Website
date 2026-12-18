import { education, leadership, recognition } from '../../content/portfolio';
import { Marker } from '../Marker';
import { SectionTitle } from '../primitives';

/** One paragraph on school, then leadership and recognition as rows. */
export function AboutBlock({ heading = true }: { heading?: boolean }) {
  const Title = heading ? 'h3' : 'h2';
  return (
    <section className="home-sec" {...(heading ? { 'aria-labelledby': 'about-title' } : { 'aria-label': 'About me' })}>
      <div className="home-head">
        {heading && <SectionTitle id="about-title">About me</SectionTitle>}
        <p className={heading ? 'ab-lede' : 'ab-lede ab-lede-top'}>
          I&rsquo;m finishing a {education.degree.replace('B.S. ', 'B.S. in ')} at SUNY Oswego, graduating in <Marker>May 2027</Marker>.
        </p>
      </div>
      <div className="rl ab-rows">
        {leadership.map((l) => (
          <div key={l.role + l.org} className="ab-row">
            <Title className="ab-title">{l.role}</Title>
            <p className="ab-meta">
              {l.org} · {l.period}
            </p>
            <p className="ab-note">{l.note}</p>
          </div>
        ))}
        {recognition.map((r) => (
          <div key={r.title} className="ab-row">
            <Title className="ab-title">{r.title}</Title>
            <p className="ab-meta">
              {r.org} · {r.year}
            </p>
            <p className="ab-note">{r.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
