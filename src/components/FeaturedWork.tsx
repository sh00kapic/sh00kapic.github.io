import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Project } from '../data/types'
import { Icon, Spark } from './Icon'
import { useContent } from './useContent'

function Tags({ items }: { items: string[] }) {
  return <span className="tags">{items.map(item => <span key={item}>{item}</span>)}</span>
}

function Cover({ project }: { project: Project }) {
  return <span className="cover">
    <img width="768" height="512" src={'/assets/' + project.image + '.webp'} alt="" />
  </span>
}

function ProjectDialog({ initial, onClose }: { initial: Project | 'all'; onClose: () => void }) {
  const { ui, projects } = useContent()
  const [view, setView] = useState(initial)
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const selected = useRef<string>('')
  const previous = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])
  useEffect(() => {
    if (view === 'all' && previous.current) {
      previous.current.focus()
    } else {
      dialog.current?.scrollTo(0, 0)
      title.current?.focus({ preventScroll: true })
    }
  }, [view])

  return <dialog ref={dialog} aria-labelledby="modal-heading" onCancel={onClose}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="modal-body">
      <div className="modal-nav">
        {view !== 'all' && initial === 'all' ?
          <button className="text-link" onClick={() => setView('all')}><Icon name="back" />{ui.all}</button>
          : <Spark />}
        <button className="icon-btn" onClick={onClose} aria-label={ui.close}><Icon name="close" size={22} /></button>
      </div>
      <h2 tabIndex={-1} id="modal-heading" ref={title}>{view === 'all' ? ui.all : view.name}</h2>
      {view === 'all' ? <div className="archive">
        {projects.map(project =>
          <button key={project.name} ref={selected.current === project.name ? previous : null}
            onClick={() => { selected.current = project.name; setView(project) }}>
            <span><strong>{project.name}</strong><small>{project.caption || project.description}</small></span>
            <Icon name="right" />
          </button>)}
      </div> : <div className="case">
        {view.meta && <small>{view.meta}</small>}
        {view.image && <Cover project={view} />}
        {view.caption && <h3>{view.caption}</h3>}
        <p>{view.description}</p>
        <Tags items={view.tech} />
        {view.links.length > 0 && <div className="actions">
          {view.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="btn outlined">
            {link.label} <Icon name="upRight" size={16} />
          </a>)}
        </div>}
      </div>}
    </div>
  </dialog>
}

export default function FeaturedWork() {
  const { projects, ui } = useContent()
  const [view, setView] = useState<Project | 'all' | null>(null)
  return <section className="section" id="work">
    <div className="section-head">
      <h2><Spark />{ui.projectTitle}</h2>
      <button className="text-link" onClick={() => setView('all')} aria-haspopup="dialog">
        {ui.viewAll} <Icon name="right" />
      </button>
    </div>
    <div className="projects">
      {projects.filter(p => p.image).map(project => <article key={project.name}>
        <Cover project={project} />
        <h3>
          <button onClick={() => setView(project)} aria-haspopup="dialog">
            {project.name}<Icon name="upRight" size={20} />
          </button>
        </h3>
        <p>{project.caption}</p>
        <Tags items={project.tech.slice(0,3)} />
      </article>)}
    </div>
    {view && <ProjectDialog initial={view} onClose={() => setView(null)} />}
  </section>
}
