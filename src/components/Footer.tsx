import { profile } from '../content/portfolio';
import { Link } from './Link';
import { SiteShell, TextLink } from './primitives';

export function Footer() {
  return (
    <footer className="site-footer">
      <SiteShell>
        <div className="footer-main">
          <div>
            <h2>Let’s talk software.</h2>
            <p>Have a project or an engineering role in mind?</p>
          </div>
          <Link to="/contact" className="action-link">Get in touch</Link>
        </div>
        <div className="footer-meta">
          <p>{profile.name} <span>Software engineer in {profile.location}</span></p>
          <p className="footer-links">
            <TextLink href={`mailto:${profile.email}`}>Email</TextLink>
            <TextLink href={profile.github}>GitHub</TextLink>
            <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          </p>
        </div>
      </SiteShell>
    </footer>
  );
}
