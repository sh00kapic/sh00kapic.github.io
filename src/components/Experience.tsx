import { Icon, Spark } from './Icon'
import { useContent } from './useContent'

export default function Experience() {
  const { experience, ui, stack } = useContent()
  return <section className="section" id="experience">
    <h2><Spark />{ui.experience}</h2>
    <div className="roles">
      {experience.map(role => <details key={role.company}>
        <summary>
          <span className="period">{role.period}</span>
          <span className="company">{role.company}</span>
          <span>{role.title}</span>
          <Icon name="plus" size={22} />
        </summary>
        <div className="job">
          <small>{role.place} · {role.stack}</small>
          <ul>{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
        </div>
      </details>)}
    </div>
    <details id="stack" className="stack">
      <summary>{ui.stack}<Icon name="plus" size={22} /></summary>
      <dl>
        {stack.map(item => <div key={item.group}><dt>{item.group}</dt><dd>{item.items.join(' · ')}</dd></div>)}
      </dl>
    </details>
  </section>
}
