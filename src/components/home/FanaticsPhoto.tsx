import { experience } from '../../content/portfolio';
import { Picture } from '../primitives';

const role = experience[0];

/** Full-bleed photo from the Fanatics office with a caption row. */
export function FanaticsPhoto() {
  if (!role.photo) return null;
  return (
    <figure className="fp">
      <Picture image={role.photo.src} sizes="100vw" alt={role.photo.alt} className="fp-img" />
      <figcaption className="fp-cap">
        <span>{role.photo.caption}</span>
        <span>{role.period}</span>
      </figcaption>
    </figure>
  );
}
