import { profile, social } from '../data/profile';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span className="footer__name">{profile.name}</span>
      <nav className="footer__links" aria-label="Footer">
        <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={social.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={`mailto:${social.email}`}>Email</a>
        <a href={social.resume} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
        {social.youtube && (
          <a href={social.youtube} target="_blank" rel="noopener noreferrer">
            Youtube
          </a>
        )}
      </nav>
      <p className="footer__copy">
        © {year} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
