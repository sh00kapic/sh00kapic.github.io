/// <reference types="vite/client" />

import type { Locale } from '../i18n.ts'

type Translation = { locale: Locale; title: string; markdown: string }
type Post = {
  id: string
  date: string
  translations: Partial<Record<Locale, Translation>>
  fallback: Translation
}

const files = import.meta.glob<string>('./????-??-??-*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const articles = new Map<string, Post>()

for (const [path, source] of Object.entries(files)) {
  const filename = /^\.\/(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)(\.en)?\.md$/.exec(path)
  const markdown = source.trimStart()
  const heading = /^# ([^\r\n]+)(?:\r?\n|$)/.exec(markdown)
  const title = heading?.[1].trim()
  if (!filename || !heading || !title) continue

  const [, date, slug, englishSuffix] = filename
  const published = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(published.getTime()) || published.toISOString().slice(0, 10) !== date) continue

  const id = `writeup-${date}-${slug}`
  const locale = englishSuffix ? 'en' : 'fr'
  const translation = { locale, title, markdown: markdown.slice(heading[0].length).trim() } satisfies Translation
  const post = articles.get(id) ?? { id, date, translations: {}, fallback: translation }
  post.translations[locale] = translation
  articles.set(id, post)
}

export const posts = [...articles.values()].sort((first, second) => second.id.localeCompare(first.id))
