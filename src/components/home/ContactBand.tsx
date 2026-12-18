import { profile, RESUME_URL } from '../../content/portfolio';
import { Contact } from '../Contact';
import { ButtonLink, SectionTitle, TextLink } from '../primitives';

/** Dark closing band: the ask, the quick links, then the form. */
export function ContactBand() {
  return (
    <section className="band cb" aria-labelledby="contact-title">
      <div className="cb-in">
        <SectionTitle id="contact-title">Hiring for an internship or new grad role?</SectionTitle>
        <div className="cb-actions">
          <ButtonLink to={RESUME_URL} variant="mark">
            Open my résumé
          </ButtonLink>
        </div>
        <p className="cb-links">
          <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          <TextLink href={profile.github}>GitHub</TextLink>
        </p>
        <div className="cb-form">
          <Contact bare />
        </div>
      </div>
    </section>
  );
}
