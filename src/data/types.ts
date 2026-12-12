export type Project = {
  name: string
  image?: string
  caption?: string
  meta?: string
  description: string
  tech: string[]
  links: { label: string; url: string }[]
}

export type Content = {
  profile: {
    name: string
    role: string
    location: string
    availability: string
    email: string
    github: string
    linkedin: string
    lede: string
    islandAlt: string
  }
  ui: {
    seeWork: string
    downloadCv: string
    copy: string
    copied: string
    skipToWork: string
    sections: string
    themeToLight: string
    themeToDark: string
    language: string
    contact: string
    close: string
    all: string
    viewAll: string
    back: string
    top: string
    projectTitle: string
    experience: string
    about: string
    stack: string
    security: string
  }
  nav: { id: string; label: string }[]
  headings: { writeups: { label: string; title: string } }
  projects: Project[]
  experience: {
    company: string
    title: string
    stack: string
    place: string
    period: string
    bullets: string[]
  }[]
  stack: { group: string; items: string[] }[]
  security: { profileUrl: string; detail: string }
  writeups: { empty: string; permalink: string; loading: string }
  education: { school: string; detail: string; period: string }[]
  highlights: { year: string; label: string }[]
  about: { paragraphs: string[]; educationTitle: string; recognitionTitle: string; languagesValue: string }
  contact: { title: string; note: string }
  cvs: { lang: string; code: string; label: string; file: string }[]
}
