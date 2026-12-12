import { Icon } from './Icon'
import { useContent, useLocale } from './useContent'

export function Socials() {
  const { profile } = useContent()
  return <div className="socials">
    <a aria-label="GitHub" title="GitHub" href={profile.github} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
        <path d="M12 .7A11.55 11.55 0 0 0 8.35 23.2c.58.1.8-.25.8-.56v-2.16c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.97.1-.75.4-1.26.74-1.55-2.57-.29-5.27-1.29-5.27-5.71 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.19a11 11 0 0 1 5.79 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.6.23 2.78.11 3.07a4.5 4.5 0 0 1 1.19 3.11c0 4.44-2.7 5.41-5.28 5.69.42.36.79 1.07.79 2.15v3.17c0 .31.21.67.8.56A11.55 11.55 0 0 0 12 .7Z"/>
      </svg>
    </a>
    <a aria-label="LinkedIn" title="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm3.1 3a1.94 1.94 0 1 0 0 3.88A1.94 1.94 0 1 0 6.1 4ZM4.4 9.5V20h3.4V9.5Zm5.6 0V20h3.3v-5.2c0-1.5.29-2.69 2-2.69 1.67 0 1.72 1.45 1.72 2.76V20h3.3v-5.8c0-2.85-.61-4.98-3.95-4.98-1.61 0-2.71.85-3.15 1.69V9.5Z"/>
      </svg>
    </a>
  </div>
}

export default function Hero() {
  const { profile, ui, cvs } = useContent()
  const locale = useLocale()
  return <section className="hero" aria-labelledby="name">
    <div className="intro">
      <div className="meta">
        <span className="available">{profile.availability}</span>
        <span className="location"><Icon name="pin" size={16} />{profile.location}</span>
      </div>
      <h1 id="name">{profile.name}<span>.</span></h1>
      <p className="role">{profile.role}</p>
      <p className="lede">{profile.lede}</p>
      <div className="actions">
        <a className="btn filled" href="#work">{ui.seeWork}<Icon name="down" /></a>
        <a className="btn outlined" href={cvs.find(cv => cv.code === locale)?.file} download>{ui.downloadCv}<Icon name="download" /></a>
        <Socials />
      </div>
    </div>
    <figure>
      <img width="1344" height="896" src="/assets/reunion.webp" alt={profile.islandAlt}
        srcSet="/assets/reunion-small.webp 768w, /assets/reunion.webp 1344w" sizes="(max-width: 760px) 94vw, (max-width: 1400px) 46vw, 650px" />
      <figcaption lang="fr">La Réunion
        <svg viewBox="0 0 58 38" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 4Q34 0 50 33M40 28l11 6 1-12" />
        </svg>
      </figcaption>
    </figure>
  </section>
}
