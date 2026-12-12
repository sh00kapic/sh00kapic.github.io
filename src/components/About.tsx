import { Icon, Spark } from './Icon'
import { useContent } from './useContent'

export default function About() {
  const { ui, about, education, highlights, security } = useContent()
  return <section className="section" id="about">
    <h2><Spark />{ui.about}</h2>
    <div className="bio">
      <div>
        {about.paragraphs.map(p => <p key={p}>{p}</p>)}
        <small>{about.languagesValue}</small>
      </div>
      <div className="education">
        <h3>{about.educationTitle}</h3>
        {education.slice().reverse().map(e => <p key={e.school}><strong>{e.school}</strong><br />{e.detail}</p>)}
        <h3>{about.recognitionTitle}</h3>
        {highlights.map(h => <p key={h.year}>{h.year} · {h.label}</p>)}
        <h3 id="security">{ui.security}</h3>
        <p>{security.detail} <a href={security.profileUrl} className="text-link" target="_blank" rel="noreferrer">TryHackMe <Icon name="upRight" size={14} /></a></p>
      </div>
    </div>
  </section>
}
