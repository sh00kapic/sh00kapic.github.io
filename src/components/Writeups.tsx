import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { posts } from '../writeups/posts.ts'
import { useContent, useLocale } from './useContent.ts'

const WriteupMarkdown = lazy(() => import('./WriteupMarkdown.tsx'))

export default function Writeups() {
  const { headings, writeups } = useContent()
  const locale = useLocale()
  const disclosure = useRef<HTMLDetailsElement>(null)
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => new Set())
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })
  const entries = posts.map(({ id, date, translations, fallback }) => ({
    id,
    date,
    translation: translations[locale] ?? fallback,
  }))

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1)
      const section = disclosure.current
      if (!section) return
      if (id === section.id) {
        section.open = true
        return
      }
      if (!id.startsWith('writeup-')) return
      const article = document.getElementById(id)
      if (!(article instanceof HTMLDetailsElement) || !section.contains(article)) return

      section.open = true
      article.open = true
      article.scrollIntoView()
    }

    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  return (
    <details id="writeups" className="section" ref={disclosure}>
      <summary className="writeups-summary">
        <h2 className="section-title">
          <span className="section-label" aria-hidden="true">{headings.writeups.label}</span>
          <span className="writeups-title">{headings.writeups.title}</span>
        </h2>
      </summary>
      {entries.length === 0 ? (
        <p className="writeups-empty">{writeups.empty}</p>
      ) : (
        <ul className="writeups-list" role="list">
          {entries.map(({ id, date, translation }) => (
            <li key={id}>
              <details
                id={id}
                className="writeup"
                onToggle={(event) => {
                  if (event.currentTarget.open) {
                    setOpened((previous) => previous.has(id) ? previous : new Set([...previous, id]))
                  }
                }}
              >
                <summary>
                  <h3>
                    <span lang={translation.locale}>{translation.title}</span>
                    <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                  </h3>
                </summary>
                <div className="writeup-prose" lang={translation.locale}>
                  <a className="writeup-permalink" href={`#${id}`} lang={locale}>{writeups.permalink}</a>
                  {opened.has(id) && (
                    <Suspense fallback={<p role="status" lang={locale}>{writeups.loading}</p>}>
                      <WriteupMarkdown id={id}>{translation.markdown}</WriteupMarkdown>
                    </Suspense>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </details>
  )
}
