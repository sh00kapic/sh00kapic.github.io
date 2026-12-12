import type { Content } from './types.ts'

const en: Content = {
  profile: {
    name: "Cédric Roulof",
    role: "Software Engineer",
    location: "Paris, France",
    availability: "Available for work",
    email: "pro@cedricroulof.com",
    github: "https://github.com/sh00kapic",
    linkedin: "https://www.linkedin.com/in/c%C3%A9dric-roulof-494026258/",
    lede: "I build full-stack web applications and developer tools, including a static analyzer for C and C++.",
    islandAlt: "Palm trees and volcanic peaks on the coast of Réunion, my home island."
  },
  ui: {
    seeWork: "View projects",
    downloadCv: "Download CV",
    copy: "Copy email address",
    copied: "Copied",
    skipToWork: "Skip to projects",
    sections: "Navigation",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    language: "Language",
    contact: "Get in touch",
    close: "Close",
    all: "All projects",
    viewAll: "View all projects",
    back: "Back",
    top: "Back to top",
    projectTitle: "Selected projects",
    experience: "Experience",
    about: "About me",
    stack: "Technical skills",
    security: "Cybersecurity"
  },
  nav: [
    {
      id: "work",
      label: "Projects"
    },
    {
      id: "experience",
      label: "Experience"
    },
    {
      id: "about",
      label: "About"
    },
    {
      id: "writeups",
      label: "Write-ups"
    }
  ],
  headings: {
    writeups: {
      label: "CTF",
      title: "CTF write-ups"
    }
  },
  writeups: {
    empty: "No write-ups published yet.",
    permalink: "Permalink",
    loading: "Loading write-up…"
  },
  projects: [
    {
      name: "CoreTrace",
      image: "coretrace",
      meta: "Open source · Team of four",
      caption: "Static analysis for C and C++ projects, built on LLVM and Clang.",
      description: "A single C++ issue can span several source files. On a team of four, I’m responsible for the interface that helps developers make sense of those findings. CoreTrace combines several analyzers and exports their results in SARIF so teams can review them in their editor or during continuous integration.",
      tech: [
        "C++20",
        "LLVM/Clang 20",
        "CMake",
        "Python",
        "SARIF"
      ],
      links: [
        {
          url: "https://github.com/CoreTrace/coretrace",
          label: "Source code"
        },
        {
          url: "https://github.com/CoreTrace",
          label: "Organization"
        }
      ]
    },
    {
      name: "Ace",
      image: "ace",
      meta: "Desktop application",
      caption: "A desktop overlay for chatting with Claude and ChatGPT.",
      description: "I built a desktop overlay that opens with a keyboard shortcut and brings both conversation histories together. It supports voice input with Whisper, attachments and streaming replies.",
      tech: [
        "Rust",
        "Tauri v2",
        "React",
        "TypeScript"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/Ace",
          label: "Source"
        },
        {
          url: "https://github.com/sh00kapic/Ace/releases",
          label: "Releases"
        }
      ]
    },
    {
      name: "MyEditor",
      image: "myeditor",
      meta: "Web application",
      caption: "A browser-based PDF editor that lets you sign with your phone.",
      description: "Drawing a signature with a mouse is awkward. I built a PDF editor that pairs a phone with the browser through a QR code. You sign on the touchscreen and the signature goes directly to the document. The PDF stays on the computer.",
      tech: [
        "Next.js",
        "TypeScript",
        "PDF.js",
        "pdf-lib",
        "PeerJS"
      ],
      links: [
        {
          label: "Open the app",
          url: "https://cedricroulof.com/MyEditor/"
        }
      ]
    },
    {
      name: "ASCII_Art",
      description: "Two C++ renderers turn video files or a live webcam feed into ASCII art in the terminal.",
      tech: [
        "C++",
        "OpenCV",
        "CMake"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/ASCII_Art",
          label: "Source code"
        }
      ]
    },
    {
      name: "StreaMe",
      description: "Low-latency iPhone screen mirroring to Windows — hardware decode, zero-copy GPU rendering, 1080p60 under 100 ms on a LAN.",
      tech: [
        "C++20",
        "Direct3D 11",
        "Media Foundation",
        "React"
      ],
      links: []
    },
    {
      name: "TinyVM",
      description: "A 64-bit virtual machine written from scratch — custom instruction set, assembler, and bytecode interpreter.",
      tech: [
        "C++",
        "ISA design",
        "Bytecode"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/TinyVM",
          label: "Source code"
        }
      ]
    },
    {
      name: "Flowfy",
      description: "A Zapier alternative: connect services and automate workflows between them.",
      tech: [
        "Node",
        "React"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/Flowfy",
          label: "Source code"
        }
      ]
    },
    {
      name: "TheBrickler",
      description: "A cross-platform idle game that ships to browser, desktop and mobile from one codebase.",
      tech: [
        "TypeScript",
        "React",
        "Phaser 3",
        "Electron",
        "Capacitor"
      ],
      links: []
    },
    {
      name: "Minishell",
      description: "A UNIX shell written in C — parsing, pipes, redirections, job control, no libraries.",
      tech: [
        "C",
        "POSIX"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/Minishell",
          label: "Source code"
        }
      ]
    },
    {
      name: "MyHunter",
      description: "Duck Hunt rebuilt from scratch in C with CSFML, in a single week.",
      tech: [
        "C",
        "CSFML"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/MyHunter",
          label: "Source code"
        }
      ]
    }
  ],

  experience: [
    {
      company: 'Groupe Caille',
      title: 'Fullstack Developer',
      stack: 'Python · React · MySQL',
      place: 'Réunion Island, France',
      period: 'Apr — Aug 2025',
      bullets: [
        'Rewrote a business-critical internal application from WinDev to a Python and React stack, improving performance and modernising the interface.',
        'Migrated the production database from Oracle to MySQL, preserving data integrity while cutting licensing overhead.',
        'Interviewed stakeholders across several departments to map requirements and drive the UI/UX decisions.',
      ],
    },
    {
      company: 'Régal Vanille',
      title: 'Fullstack Developer',
      stack: 'Node.js · React · MySQL · AWS',
      place: 'Réunion Island, France',
      period: 'Sep 2024 — Feb 2025',
      bullets: [
        'Built a production e-commerce platform end to end — Node.js backend, React frontend, MySQL data layer.',
        'Re-architected hosting on AWS, increasing site availability and uptime.',
      ],
    },
    {
      company: 'Département de La Réunion (DSID)',
      title: 'Fullstack Developer',
      stack: 'PHP Laravel · Vue.js · C++',
      place: 'Réunion Island, France',
      period: 'Aug — Dec 2023',
      bullets: [
        'Deployed a self-hosted large language model for internal users, including dataset preparation and fine-tuning.',
        'Designed and implemented the REST APIs that exposed the model to internal applications.',
      ],
    },
  ],

  stack: [
    { group: 'Languages', items: ['C', 'C++20', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'Rust', 'SQL', 'HLSL'] },
    { group: 'Frontend', items: ['React', 'Vue.js', 'Next.js', 'HTML', 'CSS', 'Figma'] },
    { group: 'Backend & data', items: ['Node.js', 'Laravel', 'REST API design', 'MySQL', 'Oracle', 'Migrations'] },
    { group: 'Systems', items: ['LLVM', 'Clang', 'Static analysis', 'SARIF', 'CMake', 'Linux'] },
    { group: 'AI / ML', items: ['LLM fine-tuning', 'llama.cpp', 'Local LLM deployment'] },
    { group: 'DevOps & cloud', items: ['Docker', 'AWS', 'DigitalOcean', 'CI/CD', 'GitHub Actions', 'Git', 'SSH'] },
    { group: 'Security', items: ['Penetration testing', 'Burp Suite', 'Hydra', 'CTF', 'Remediation'] },
    { group: 'Games', items: ['Unreal Engine 5', 'Unity', 'Three.js'] },
  ],

  about: {
    paragraphs: [
      "I’m from Réunion Island and now live in Paris, where I’m finishing my computer science degree at Epitech. I spent a semester in South Korea studying game development.",
      "I started out making games and working in the terminal. These days, I spend most of my time on CoreTrace, figuring out how to turn a compiler diagnostic into something a developer can act on."
    ],
    educationTitle: "Education",
    recognitionTitle: "Recognition",
    languagesValue: "Native French · Professional English"
  },
  security: {
    profileUrl: "https://tryhackme.com/p/sh00kapic",
    detail: "I designed and taught an introductory cybersecurity module for first-year students at Epitech in 2024."
  },
  contact: {
    title: "Let’s talk",
    note: "I’m open to roles in France and remote opportunities."
  },

  education: [
    {
      school: 'Keimyung University — Seongso Campus',
      detail: 'Exchange semester, video game development · South Korea · GPA 3.9 / 4.0',
      period: 'Aug 2025 — 2026',
    },
    {
      school: 'Epitech',
      detail: 'MSc Computer Science (RNCP Level 7), Software Engineering Expert · 5th year',
      period: 'Sep 2022 — 2027',
    },
  ],

  highlights: [
    {
      year: '2024',
      label: 'Grand prize at the Innov4Safe hackathon, Préfecture de La Réunion — an intelligent system that reports local field data automatically during cyclone events.',
    },
  ],

  cvs: [
    { lang: 'EN', code: 'en', label: 'English', file: '/assets/CV_Cedric_Roulof_EN.pdf' },
    { lang: 'FR', code: 'fr', label: 'Français', file: '/assets/CV_Cedric_Roulof_FR.pdf' },
  ],
}

export default en
