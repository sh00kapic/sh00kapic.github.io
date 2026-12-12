import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function WriteupMarkdown({ id, children }: { id: string; children: string }) {
  return (
    <Markdown
      skipHtml
      remarkPlugins={[remarkGfm]}
      remarkRehypeOptions={{ clobberPrefix: `${id}-` }}
      components={{ pre: ({ children }) => <pre tabIndex={0}>{children}</pre>, h1: 'h4', h2: 'h4', h3: 'h5', h4: 'h6', h5: 'h6' }}
    >
      {children}
    </Markdown>
  )
}
