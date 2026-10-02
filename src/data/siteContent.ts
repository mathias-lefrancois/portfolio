import type { SiteContent } from "@/data/types";

export const siteContent: SiteContent = {
  ui: {
    theme: {
      light: { fr: "Thème clair", en: "Light theme" },
      dark: { fr: "Thème sombre", en: "Dark theme" },
    },
  },
  profile: {
    name: "Mathias Lefrançois",
  },
  doors: [
    {
      id: "recruiter",
      wordsAndTime: { fr: "", en: "" },
      label: { fr: "Vous recrutez", en: "You're hiring" },
      sub: {
        fr: "Directement vers le concret",
        en: "Straight to the point",
      },
      description: {
        fr: "Faits et dates, sans détour : qui je suis, ce que j'ai construit, ce que je suis capable de faire.",
        en: "Facts and dates, no detours: who I am, what I've built, what I can do.",
      },
      checks: [
        {
          fr: "Formation et parcours, en dates",
          en: "Education and background, with dates",
        },
        {
          fr: "Projets livrés, avec leurs liens et leurs démos",
          en: "Shipped projects, with links and demos",
        },
        {
          fr: "CV en PDF, en français ou en anglais",
          en: "CV as a PDF, in French or English",
        },
      ],
      sample: { fr: "", en: "" },
      depth: "summary",
      sections: ["education", "projects", "skills", "contact"],
    },
    {
      id: "dev",
      wordsAndTime: { fr: "", en: "" },
      label: { fr: "Vous codez", en: "You code" },
      sub: {
        fr: "Ouvre le capot",
        en: "Open the hood",
      },
      description: {
        fr: "Ce qu'il y a sous le capot : architecture, stack, et les erreurs dont j'ai appris quelque chose.",
        en: "What's under the hood: architecture, stack, and the mistakes I learned from.",
      },
      checks: [
        {
          fr: "Choix d'architecture, expliqués",
          en: "Architecture choices, explained",
        },
        {
          fr: "Compromis et regrets",
          en: "Trade-offs and regrets",
        },
        {
          fr: "Stack et outils, en détail",
          en: "Stack and tools, in detail",
        },
        {
          fr: "Extraits de code commentés",
          en: "Annotated code snippets",
        },
      ],
      sample: {
        fr: "La sauvegarde locale seule était une erreur : le schéma reste prisonnier d'un navigateur.",
        en: "Local-only saving was a mistake: the schema stays trapped in one browser.",
      },
      depth: "details",
      sections: ["projects", "skills", "education", "contact"],
    },
    {
      id: "curious",
      wordsAndTime: { fr: "", en: "" },
      label: { fr: "Vous passiez par là", en: "Just passing by" },
      sub: {
        fr: "Raconte-moi une histoire",
        en: "Tell me the story",
      },
      description: {
        fr: "Pas de jargon : d'où je viens, ce que je construis, et où j'aimerais aller.",
        en: "No jargon: where I come from, what I build, and where I'd like to go.",
      },
      checks: [
        {
          fr: "Ce que je construis, expliqué simplement",
          en: "What I build, explained simply",
        },
        {
          fr: "Pourquoi l'informatique",
          en: "Why computer science",
        },
        {
          fr: "Ce qui m'occupe en dehors du code",
          en: "What keeps me busy away from code",
        },
      ],
      sample: {
        fr: "C'est pendant un cours que j'ai eu l'idée de monter ce projet.",
        en: "I came up with the idea for this project during a class.",
      },
      depth: "base",
      sections: ["story", "education", "projects", "skills", "contact"],
    },
  ],

  projects: [
    {
      id: "draft-sql",
      name: "Draft-SQL",
      context: { fr: "", en: "" },
      summary: { fr: "", en: "" },
      details: [],
      stack: [],
      demoUrl: "https://draft-sql.vercel.app/",
      repoUrl: "https://github.com/Mathzecatt/draft-sql",
      startDate: "2026-04",
      endDate: "2026-05",
      ongoing: false,
    },
    {
      id: "labyrinthe",
      name: "Labyrinthe",
      context: { fr: "", en: "" },
      summary: { fr: "", en: "" },
      details: [],
      stack: [],
      demoUrl: "TODO",
      repoUrl: "https://github.com/Mathzecatt/labyrinthe",
      startDate: "2026-09",
      ongoing: false,
    },
    {
      id: "l1web",
      name: "Galerie d'images",
      context: { fr: "", en: "" },
      summary: { fr: "", en: "" },
      details: [],
      stack: [],
      demoUrl: "TODO",
      repoUrl: "https://github.com/Mathzecatt/L1_Web",
      startDate: "2026-02",
      endDate: "2026-05",
      ongoing: false,
    },
    {
      id: "l1bdd",
      name: "VCub",
      context: { fr: "", en: "" },
      summary: { fr: "", en: "" },
      details: [],
      stack: [],
      demoUrl: "TODO",
      repoUrl: "https://github.com/Mathzecatt/L1_BDD",
      startDate: "2026-05",
      ongoing: false,
    },
  ],

  education: [
    {
      id: "highschool",
      title: { fr: "Baccalauréat", en: "Baccalaureate" },
      place: "Lycée de la Mer, Gujan-Mestras, France",
      summary: {
        fr: "Baccalauréat général avec Mention Bien\nSpécialités : Mathématiques et NSI, physique-chimie en 1re. Section européenne en anglais",
        en: "French Baccalaureate with High Honours\nSubjects: Mathematics and Computer Science (NSI), with Physics and Chemistry in 11th grade (Year 12). European Section in English",
      },
      startDate: "2025-07",
      ongoing: false,
    },

    {
      id: "fac",
      title: {
        fr: "Licence Informatique",
        en: "Bachelor’s Degree in Computer Science",
      },
      place: "Université de Bordeaux, France",
      summary: {
        fr: "L1 validée (60 ECTS), puis intégration en BUT 2. Parcours international, cours dispensés principalement en anglais ; classé 5e de ma promotion.",
        en: "Completed Year 1 (60 ECTS), then transferred into Year 2 of the BUT programme. International track, taught mostly in English; ranked 5th in my cohort.",
      },
      details: {
        fr: "Principaux cours suivis : Programmation (Python, C), Bases de données, Programmation Web (Node.js), Mathématiques générales.",
        en: "Primary coursework: Programming (Python, C), Databases, Web Programming (Node.js), General Mathematics.",
      },
      startDate: "2025-09",
      endDate: "2026-06",
      ongoing: false,
    },

    {
      id: "iut",
      title: {
        fr: "Bachelor Universitaire de Technologie (BUT) en Informatique",
        en: "Bachelor Universitaire de Technologie (BUT) in Computer Science",
      },
      place: "IUT de Bordeaux, France",
      summary: {
        fr: "2e année d'un BUT en trois ans (180 ECTS au total). Classe internationale, cours dispensés principalement en anglais. Parcours : Réalisation d'applications.",
        en: "Year 2 of a 3-year French bachelor-level degree (180 ECTS in total). International track, taught mostly in English. Pathway: Application Development.",
      },
      details: {
        fr: "Principaux cours : Programmation Java, Développement web, Bases de données et SQL, Analyse et conception de logiciels, Qualité et tests, Programmation système (C).",
        en: "Primary coursework: Java Programming, Web Development, Databases and SQL, Software Analysis and Design, Software Quality and Testing, Systems Programming (C).",
      },
      startDate: "2026-09",
      ongoing: true,
    },
  ],

  skills: [
    {
      label: { fr: "Programmation", en: "Programming" },
      items: ["Python", "JavaScript", "SQL", "TypeScript", "Java", "C"],
    },
    {
      label: { fr: "Technologies Web", en: "Web Technologies" },
      items: ["React", "HTML/CSS", "Node.js", "Next.js", "Tailwind CSS"],
    },
    {
      label: { fr: "Outils", en: "Tools" },
      items: ["Git", "VS Code", "LaTeX"],
    },
  ],
  languages: [
    {
      id: "french",
      name: { fr: "Français", en: "French" },
      level: "Native",
    },
    {
      id: "english",
      name: { fr: "Anglais", en: "English" },
      level: "B2",
    },
    {
      id: "spanish",
      name: { fr: "Espagnol", en: "Spanish" },
      level: "A2",
    },
  ],
  contact: {
    githubUrl: "https://github.com/Mathzecatt",
    linkedinUrl: "https://www.linkedin.com/in/mathias-lefran%C3%A7ois/",
    email: "contact@mathiaslefrancois.fr",
  },
  sectionTitles: {
    projects: { fr: "Projets", en: "Projects" },
    education: { fr: "Formation", en: "Education" },
    skills: { fr: "Compétences", en: "Skills" },
    contact: { fr: "Contact", en: "Contact" },
    story: { fr: "Mon Histoire", en: "My Story" },
  },
  story: [
    {
      fr: "TODO",
      en: "TODO",
    },
  ],
};
