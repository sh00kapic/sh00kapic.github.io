import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import LangToggle from './LangToggle'
import { useContent } from './useContent'

function ThemeToggle() {
  const { ui } = useContent()
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const label = dark ? ui.themeToLight : ui.themeToDark
  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#fbfaf6' : '#191a1b')
    try { localStorage.setItem('theme', theme) } catch { /* Storage is optional. */ }
    setDark(!dark)
  }
  return <button aria-label={label} title={label} className="icon-btn theme" onClick={toggle}>
    <Icon name={dark ? 'sun' : 'moon'} size={20} />
  </button>
}

export default function Nav() {
  const { profile, ui, nav } = useContent()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return <header className="masthead shell" ref={header} onClick={e => {
    if ((e.target as Element).closest('a')) setOpen(false)
  }}>
    <a className="mark" href="#top" aria-label={'CR. — ' + profile.name}>CR<span>.</span></a>
    <div className="utilities">
      <LangToggle />
      <ThemeToggle />
      <a className="btn filled" href="#contact">{ui.contact} <Icon name="upRight" size={16} /></a>
      <button ref={menu} className="icon-btn menu" aria-controls="sections" aria-expanded={open}
        aria-label={open ? ui.close : ui.sections} onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} size={23} />
      </button>
    </div>
    <nav id="sections" aria-label={ui.sections} className={open ? 'open' : ''}>
      {nav.map(item => <a href={'#' + item.id} key={item.id}>{item.label}</a>)}
      <a className="mobile-contact" href="#contact">{ui.contact} <Icon name="upRight" /></a>
    </nav>
  </header>
}
