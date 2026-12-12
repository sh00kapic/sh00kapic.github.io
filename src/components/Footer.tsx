import { useEffect, useState } from 'react'
import { Socials } from './Hero'
import { Icon } from './Icon'
import { useContent } from './useContent'

export default function Footer() {
  const { ui, contact, profile, cvs } = useContent()
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(id)
  }, [copied])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.prompt(ui.copy, profile.email)
    }
  }
  return <footer className="shell" id="contact">
    <div className="contact">
      <div>
        <h2>{contact.title}<span>.</span></h2>
        <p>{contact.note}</p>
      </div>
      <div className="email">
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <button onClick={copyEmail} className="icon-btn" aria-label={ui.copy} title={ui.copy}>
          <Icon name={copied ? 'check' : 'copy'} />
          <span role="status">{copied && ui.copied}</span>
        </button>
      </div>
    </div>
    <div className="footline">
      <small>© {new Date().getFullYear()} {profile.name}</small>
      <Socials />
      {cvs.map(cv => <a className="text-link" key={cv.code} href={cv.file} download>CV {cv.lang}<Icon name="download" size={15} /></a>)}
      <a className="text-link" href="#top">{ui.top}<Icon name="up" size={15} /></a>
    </div>
  </footer>
}
