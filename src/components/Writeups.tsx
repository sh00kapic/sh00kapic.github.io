import { lazy, Suspense, useEffect, useState } from 'react'
import { posts } from '../writeups/posts.ts'
import Section from './Section.tsx'
import { useContent, useLocale } from './useContent.ts'

const WriteupMarkdown = lazy(() => import('./WriteupMarkdown.tsx'))

export default function Writeups() {
  const { headings, writeups } = useContent()
  const locale = useLocale()
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => new Set())
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1)
      if (!id.startsWith('writeup-')) return
      const article = document.getElementById(id)
      if (!(article instanceof HTMLDetailsElement)) return

      article.open = true
      article.scrollIntoView()
    }

    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  return (
    <Section id="writeups" label={headings.writeups.label} title={headings.writeups.title}>
      {posts.length === 0 ? (
        <p className="writeups-empty">{writeups.empty}</p>
      ) : (
        <ul className="writeups-list" role="list">
          {posts.map((post) => (
            <li key={post.id}>
              <details
                id={post.id}
                className="writeup"
                onToggle={(event) => {
                  if (event.currentTarget.open) {
                    setOpened((previous) => previous.has(post.id) ? previous : new Set([...previous, post.id]))
                  }
                }}
              >
                <summary>
                  <h3>
                    <span>{post.title}</span>
                    <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                  </h3>
                </summary>
                <div className="writeup-prose">
                  <a className="writeup-permalink" href={`#${post.id}`}>{writeups.permalink}</a>
                  {opened.has(post.id) && (
                    <Suspense fallback={<p role="status">{writeups.loading}</p>}>
                      <WriteupMarkdown id={post.id}>{post.markdown}</WriteupMarkdown>
                    </Suspense>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
