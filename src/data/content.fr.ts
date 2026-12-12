import type { Content } from './types.ts'

const fr: Content = {
  profile: {
    name: "Cédric Roulof",
    role: "Ingénieur logiciel",
    location: "Paris, France",
    availability: "Disponible",
    email: "pro@cedricroulof.com",
    github: "https://github.com/sh00kapic",
    linkedin: "https://www.linkedin.com/in/c%C3%A9dric-roulof-494026258/",
    lede: "Je crée des applications web full stack et des outils de développement, dont un analyseur statique pour le C et le C++.",
    islandAlt: "Les palmiers et les sommets volcaniques de La Réunion, mon île natale."
  },
  ui: {
    seeWork: "Mes projets",
    downloadCv: "Télécharger le CV",
    copy: "Copier l’adresse e-mail",
    copied: "Copié",
    skipToWork: "Aller aux projets",
    sections: "Navigation",
    themeToLight: "Activer le thème clair",
    themeToDark: "Activer le thème sombre",
    language: "Langue",
    contact: "Me contacter",
    close: "Fermer",
    all: "Tous les projets",
    viewAll: "Tous les projets",
    back: "Retour",
    top: "Haut de page",
    projectTitle: "Projets choisis",
    experience: "Expérience",
    about: "À propos",
    stack: "Compétences techniques",
    security: "Cybersécurité"
  },
  nav: [
    {
      id: "work",
      label: "Projets"
    },
    {
      id: "experience",
      label: "Expérience"
    },
    {
      id: "about",
      label: "À propos"
    },
    {
      id: "writeups",
      label: "Articles"
    }
  ],
  headings: {
    writeups: {
      label: "CTF",
      title: "Articles CTF"
    }
  },
  writeups: {
    empty: "Aucun article publié.",
    permalink: "Lien permanent",
    loading: "Chargement de l’article…"
  },
  projects: [
    {
      name: "CoreTrace",
      image: "coretrace",
      meta: "Open source · Équipe de quatre",
      caption: "Analyse statique de projets C et C++ avec LLVM et Clang.",
      description: "En C++, un même problème peut concerner plusieurs fichiers. Dans notre équipe de quatre, je suis responsable de l’interface qui aide les développeurs à interpréter les résultats. CoreTrace combine plusieurs analyseurs et exporte leurs diagnostics au format SARIF, pour les consulter dans un éditeur ou lors de l’intégration continue.",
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
          label: "Code source"
        },
        {
          url: "https://github.com/CoreTrace",
          label: "Organisation"
        }
      ]
    },
    {
      name: "Ace",
      image: "ace",
      meta: "Application de bureau",
      caption: "Une interface de bureau pour discuter avec Claude et ChatGPT.",
      description: "J’ai créé une interface qui s’ouvre avec un raccourci clavier et rassemble les deux historiques de conversation. Elle prend en charge la dictée avec Whisper, les pièces jointes et les réponses en temps réel.",
      tech: [
        "Rust",
        "Tauri v2",
        "React",
        "TypeScript"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/Ace",
          label: "Code source"
        },
        {
          url: "https://github.com/sh00kapic/Ace/releases",
          label: "Versions"
        }
      ]
    },
    {
      name: "MyEditor",
      image: "myeditor",
      meta: "Application web",
      caption: "Un éditeur de PDF en ligne pour signer avec son téléphone.",
      description: "Il est difficile de signer à la souris. J’ai créé un éditeur de PDF qui associe le navigateur à un téléphone via un QR code. On signe sur l’écran tactile et la signature est transférée directement sur le document. Le PDF reste sur l’ordinateur.",
      tech: [
        "Next.js",
        "TypeScript",
        "PDF.js",
        "pdf-lib",
        "PeerJS"
      ],
      links: [
        {
          label: "Ouvrir l’application",
          url: "https://cedricroulof.com/MyEditor/"
        }
      ]
    },
    {
      name: "ASCII_Art",
      description: "Deux moteurs C++ transforment des vidéos ou le flux d’une webcam en art ASCII dans le terminal.",
      tech: [
        "C++",
        "OpenCV",
        "CMake"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/ASCII_Art",
          label: "Code source"
        }
      ]
    },
    {
      name: "StreaMe",
      description: "Recopie d'écran iPhone vers Windows à très faible latence — décodage matériel, rendu GPU zéro-copie, 1080p60 sous 100 ms en LAN.",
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
      description: "Une machine virtuelle 64 bits écrite de zéro — jeu d'instructions maison, assembleur et interpréteur de bytecode.",
      tech: [
        "C++",
        "Conception d'ISA",
        "Bytecode"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/TinyVM",
          label: "Code source"
        }
      ]
    },
    {
      name: "Flowfy",
      description: "Une alternative à Zapier : connecter des services et automatiser les workflows entre eux.",
      tech: [
        "Node",
        "React"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/Flowfy",
          label: "Code source"
        }
      ]
    },
    {
      name: "TheBrickler",
      description: "Un jeu idle multiplateforme livré en navigateur, desktop et mobile depuis une seule base de code.",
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
      description: "Un shell UNIX écrit en C — parsing, pipes, redirections, gestion des jobs, sans bibliothèque.",
      tech: [
        "C",
        "POSIX"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/Minishell",
          label: "Code source"
        }
      ]
    },
    {
      name: "MyHunter",
      description: "Duck Hunt reconstruit de zéro en C avec CSFML, en une semaine.",
      tech: [
        "C",
        "CSFML"
      ],
      links: [
        {
          url: "https://github.com/sh00kapic/MyHunter",
          label: "Code source"
        }
      ]
    }
  ],

  experience: [
    {
      company: 'Groupe Caille',
      title: 'Développeur fullstack',
      stack: 'Python · React · MySQL',
      place: 'La Réunion, France',
      period: 'Avr — Août 2025',
      bullets: [
        'Réécriture d’une application interne critique de WinDev vers une stack Python et React, avec de meilleures performances et une interface modernisée.',
        'Migration de la base de production d’Oracle vers MySQL, en préservant l’intégrité des données tout en réduisant les coûts de licence.',
        'Entretiens avec les référents de plusieurs services pour cartographier les besoins et orienter les décisions UI/UX.',
      ],
    },
    {
      company: 'Régal Vanille',
      title: 'Développeur fullstack',
      stack: 'Node.js · React · MySQL · AWS',
      place: 'La Réunion, France',
      period: 'Sep 2024 — Fév 2025',
      bullets: [
        'Construction d’une plateforme e-commerce de bout en bout — back-end Node.js, front-end React, données MySQL.',
        'Réarchitecture de l’hébergement sur AWS, avec une meilleure disponibilité du site.',
      ],
    },
    {
      company: 'Département de La Réunion (DSID)',
      title: 'Développeur fullstack',
      stack: 'PHP Laravel · Vue.js · C++',
      place: 'La Réunion, France',
      period: 'Août — Déc 2023',
      bullets: [
        'Déploiement d’un grand modèle de langage auto-hébergé pour les besoins internes, incluant la préparation du jeu de données et le fine-tuning.',
        'Conception et implémentation des API REST exposant le modèle aux applications internes.',
      ],
    },
  ],

  stack: [
    { group: 'Langages', items: ['C', 'C++20', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'Rust', 'SQL', 'HLSL'] },
    { group: 'Front-end', items: ['React', 'Vue.js', 'Next.js', 'HTML', 'CSS', 'Figma'] },
    { group: 'Back-end & données', items: ['Node.js', 'Laravel', 'Conception d’API REST', 'MySQL', 'Oracle', 'Migrations'] },
    { group: 'Systèmes', items: ['LLVM', 'Clang', 'Analyse statique', 'SARIF', 'CMake', 'Linux'] },
    { group: 'IA / ML', items: ['Fine-tuning de LLM', 'llama.cpp', 'Déploiement de LLM locaux'] },
    { group: 'DevOps & cloud', items: ['Docker', 'AWS', 'DigitalOcean', 'CI/CD', 'GitHub Actions', 'Git', 'SSH'] },
    { group: 'Sécurité', items: ['Tests d’intrusion', 'Burp Suite', 'Hydra', 'CTF', 'Remédiation'] },
    { group: 'Jeux vidéo', items: ['Unreal Engine 5', 'Unity', 'Three.js'] },
  ],

  about: {
    paragraphs: [
      "Originaire de La Réunion, je vis à Paris où je termine mes études d’informatique à Epitech. J’ai aussi passé un semestre en Corée du Sud à étudier le développement de jeux vidéo.",
      "J’ai commencé par les jeux et le terminal. Aujourd’hui, je consacre l’essentiel de mon temps à CoreTrace. Mon travail consiste à rendre les diagnostics du compilateur utiles aux développeurs."
    ],
    educationTitle: "Formation",
    recognitionTitle: "Distinctions",
    languagesValue: "Français natif · Anglais professionnel"
  },
  security: {
    profileUrl: "https://tryhackme.com/p/sh00kapic",
    detail: "En 2024, j’ai conçu et enseigné un module d’introduction à la cybersécurité aux étudiants de première année à Epitech."
  },
  contact: {
    title: "Parlons-en",
    note: "Je suis disponible pour un poste en France ou à distance."
  },

  education: [
    {
      school: 'Keimyung University — campus de Seongso',
      detail: 'Semestre d’échange, développement de jeux vidéo · Corée du Sud · moyenne 3,9 / 4,0',
      period: 'Août 2025 — 2026',
    },
    {
      school: 'Epitech',
      detail: 'Master en informatique (RNCP niveau 7), Expert en ingénierie logicielle · 5e année',
      period: 'Sep 2022 — 2027',
    },
  ],

  highlights: [
    {
      year: '2024',
      label: 'Grand prix du hackathon Innov4Safe, Préfecture de La Réunion — un système intelligent qui remonte automatiquement les données de terrain pendant les épisodes cycloniques.',
    },
  ],

  cvs: [
    { lang: 'EN', code: 'en', label: 'English', file: '/assets/CV_Cedric_Roulof_EN.pdf' },
    { lang: 'FR', code: 'fr', label: 'Français', file: '/assets/CV_Cedric_Roulof_FR.pdf' },
  ],
}

export default fr
