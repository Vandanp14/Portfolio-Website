import { Fragment } from 'react';
import { resumeLines } from '../../content/portfolio';
import { Marker } from '../Marker';
import { Picture, TextLink } from '../primitives';
import { UnfoldLine } from '../UnfoldLine';

/** Wraps each number, percentage and "ms" figure in a Marker. */
function withMarkers(text: string) {
  return text.split(/(\d[\d,]*(?:\.\d+)?(?:%| ms)?)/g).map((part, i) =>
    i % 2 === 1 ? <Marker key={i}>{part}</Marker> : <Fragment key={i}>{part}</Fragment>,
  );
}

/** The three lines that matter most, closed except the first. */
export function ResumeLines() {
  return (
    <section className="home-sec rl-sec" aria-labelledby="short-title">
      <h2 id="short-title" className="rl-h t-section">
        The short version
      </h2>
      <div className="rl">
      {resumeLines.map((line, index) => (
        <UnfoldLine
          key={line.id}
          title={line.title}
          detail={line.detail}
          aside={line.aside}
          thumb={line.shot}
          defaultOpen={index === 0}
        >
          <div className="rl-body">
            <div className="rl-facts">
              <ul>
                {line.facts.map((fact) => (
                  <li key={fact}>{withMarkers(fact)}</li>
                ))}
              </ul>
              <TextLink to={line.to}>{line.id === 'fanatics' ? 'All my experience' : 'See the project'}</TextLink>
            </div>
            <Picture
              image={line.shot}
              sizes="(min-width: 821px) 50vw, 100vw"
              alt={line.alt}
              className="shot rl-shot"
            />
          </div>
        </UnfoldLine>
      ))}
      </div>
    </section>
  );
}
