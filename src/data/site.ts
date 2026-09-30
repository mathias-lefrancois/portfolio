export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];

export type TextByLang = Record<Lang, string>;

export type IsoDate = string;

export type DetailSection = {
  title: TextByLang;
  body: TextByLang;
};

export type Project = {
  id: string;
  name: string;
  context: TextByLang;
  summary: TextByLang;
  details: DetailSection[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  startDate: IsoDate;
  endDate?: IsoDate;
  ongoing: boolean;
};

export type Depth = "base" | "summary" | "details";

export type SectionId =
  | "education"
  | "projects"
  | "skills"
  | "contact"
  | "story";

export type DoorId = "recruiter" | "dev" | "curious";

export type Door = {
  id: DoorId;
  wordsandtime: TextByLang;
  label: TextByLang;
  sub: TextByLang;
  descrption: TextByLang;
  checks: TextByLang[];
  sample: TextByLang;
  depth: Depth;
  sections: SectionId[];
};

export type Education = {
  id: string;
  title: TextByLang;
  place: string;
  summary: TextByLang;
  details?: TextByLang;
  startDate: IsoDate;
  endDate?: IsoDate;
  ongoing: boolean;
};

export type SkillGroup = {
  label: TextByLang;
  items: string[];
};

export type LangLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";

export type LanguageSkill = {
  id: string;
  name: TextByLang;
  level: LangLevel;
};

export type Contact = {
  githubUrl: string;
  linkedinUrl: string;
  email: string;
};

export type SiteContent = {
  doors: Door[];
  projects: Project[];
  education: Education[];
  skills: SkillGroup[];
  languages: LanguageSkill[];
  contact: Contact;
  sectionTitles: Record<SectionId, TextByLang>;
  story: TextByLang[];
};

export const site: SiteContent = {
  doors: [
    {
      id: "recruiter",
      wordsandtime: { fr: "TODO", en: "TODO" },
      label: { fr: "Recruteur", en: "Recruiter" },
      sub: {
        fr: "Directement vers le concret",
        en: "Straight to the point",
      },
      descrption: {
        fr: "Faits, résultats, dates. Pas de métaphores, pas de code. Tout ce dont vous avez besoin pour vous décider en moins de 3 minutes",
        en: "Facts, outcomes, dates. No metaphors, no code. Everything you need to decide in under 3 minutes",
      },
      checks: [
        {
          fr: "Priorité aux informations nécessaires",
          en: "Prioritising essential information",
        },
        {
          fr: "Chronologie et légèreté",
          en: "Timeline and lightness",
        },
      ],
      sample: {
        fr: "TODO",
        en: "TODO",
      },
      depth: "summary",
      sections: ["education", "projects", "skills", "contact"],
    },
    {
      id: "dev",
      wordsandtime: { fr: "TODO", en: "TODO" },
      label: { fr: "Développeur", en: "Developer" },
      descrption: {
        fr: "Les choix architecturaux, les compromis que je regrette, des extraits de code réels, des tests de performance et les aspects peu charmants qui ont pourtant compté.\nChaque projet a ses contraintes, ses chiffres et une liste honnête de ce que je ferais différemment aujourd’hui. Rien n’est enjolivé.",
        en: "Architecture decisions, the trade-offs I regret, real snippets, benchmarks, and the unglamorous parts that actually mattered.\nEvery project gets its constraints, its numbers, and an honest list of what I'd reverse today. Nothing is rounded up.",
      },
      sub: {
        fr: "Ouvre le capot",
        en: "Open the hood",
      },
      checks: [
        {
          fr: "Notes sur l'architecture et extraits de code source",
          en: "Architecture notes & source snippets",
        },
        {
          fr: "Compromis, regrets",
          en: "Trade-offs, regrets",
        },
        {
          fr: "Stack utilisée, outils, pratiques opérationnelles",
          en: "Stack depth, tooling, ops practice",
        },
      ],
      sample: {
        fr: "TODO",
        en: "TODO",
      },
      depth: "details",
      sections: ["projects", "skills", "education", "contact"],
    },
    {
      id: "curious",
      wordsandtime: { fr: "TODO", en: "TODO" },
      label: { fr: "Personne curieuse", en: "Curious Person" },
      descrption: {
        fr: "Pas de jargon. Ce que je crée, pourquoi c'est important, et les détours insolites",
        en: "No jargon. What I build, why it matters, and the weird detours",
      },
      sub: {
        fr: "Raconte-moi une histoire",
        en: "Tell me the story",
      },
      checks: [
        {
          fr: "Ce que j'ai réalisé en dehors",
          en: "Things I made off-screen",
        },
        {
          fr: "Un simple humain avant tout",
          en: "A simple human after all",
        },
      ],
      sample: {
        fr: "C'est pendant un cours que j'ai eu l'idée de monter ce projet.",
        en: "I thought about building this project during a class.",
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
