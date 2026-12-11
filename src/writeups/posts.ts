/// <reference types="vite/client" />

const files = import.meta.glob<string>('./????-??-??-*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export const posts = Object.entries(files)
  .sort(([first], [second]) => second.localeCompare(first))
  .flatMap(([path, source]) => {
    const filename = /^\.\/(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(path)
    const markdown = source.trimStart()
    const heading = /^# ([^\r\n]+)(?:\r?\n|$)/.exec(markdown)
    const title = heading?.[1].trim()
    if (!filename || !heading || !title) return []

    const [, date, slug] = filename
    const published = new Date(`${date}T00:00:00Z`)
    if (Number.isNaN(published.getTime()) || published.toISOString().slice(0, 10) !== date) return []

    return [{
      id: `writeup-${date}-${slug}`,
      date,
      title,
      markdown: markdown.slice(heading[0].length).trim(),
    }]
  })
