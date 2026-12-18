import type { Project } from '../../content/portfolio';
import { Link } from '../Link';
import { Picture } from '../primitives';

/** One plate per project: the first shot, title with year, tagline, stack. Empty projects get a text tile. */
export function WorkPlates({ projects }: { projects: Project[] }) {
  return (
    <ul className="plates">
      {projects.map((project, index) => {
        const shot = project.shots[0];
        return (
          <li key={project.id} className={index === 0 ? 'plate plate-first' : 'plate'}>
            <Link to={`/work/${project.id}`} className="plate-link">
              <div className={shot?.kind === 'phone' ? 'plate-media plate-media-phone' : 'plate-media'}>
                {shot ? (
                  <Picture
                    image={shot.src}
                    sizes={
                      shot.kind === 'phone'
                        ? '260px'
                        : index === 0
                          ? '(min-width: 1320px) 1280px, 94vw'
                          : '(min-width: 821px) 46vw, 94vw'
                    }
                    alt={shot.alt}
                    className={shot.kind === 'phone' ? 'shot shot-phone' : 'shot'}
                    data-shot={`/work/${project.id}`}
                    eager={index === 0}
                  />
                ) : (
                  <p className="plate-text">{project.tagline}</p>
                )}
              </div>
              <div className="plate-head">
                <h3>{project.title}</h3>
                <span>{project.year}</span>
              </div>
              {shot && <p className="plate-tag">{project.tagline}</p>}
              <p className="plate-stack">{project.stack.join(' · ')}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
