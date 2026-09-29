export type Lang = "fr" | "en";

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

export type Depth = "base" | "summary" | "full";

export type SectionId = "education" | "projects" | "skills" | "contact";

export type DoorId = "recruiter" | "dev" | "curious";

export type Door = {
  id: DoorId;
  label: TextByLang;
  depth: Depth;
  sections: SectionId[];
};

export type Education = {
  id: string;
  title: TextByLang;
  place: string;
  summary: TextByLang;
  details?: DetailSection;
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
};

export const site: SiteContent = {
  doors: [
    {
      id: "recruiter",
      label: { fr: "Lycée de la Mer", en: "Lycée de la Mer" },
      depth: "summary",
      sections: [],
    },
  ],

  projects: [
    {
      id: "string",
      name: "string",
      context: { fr: "Lycée de la Mer", en: "Lycée de la Mer" },
      summary: { fr: "Lycée de la Mer", en: "Lycée de la Mer" },
      details: [],
      stack: [],
      demoUrl: "string",
      repoUrl: "string",
      startDate: "IsoDate",
      endDate: "IsoDate",
      ongoing: true,
    },
  ],

  education: [
    {
      id: "highschool",
      title: { fr: "Lycée de la Mer", en: "Lycée de la Mer" },
      place: "Gujan-Mestras, France",
      summary: {
        fr: "Baccalauréat général avec Mention Bien\nSpécialités : Mathématiques et NSI, physique-chimie en 1ere. Section européenne en anglais",
        en: "French Baccalaureate with High Honours\nSubjects: Mathematics and Computer Science (NSI), with Physics and Chemistry 11th grade/Year 12. European Section in English",
      },
      startDate: "07-2025",
      ongoing: false,
    },

    {
      id: "fac",
      title: {
        fr: "Licence Informatique en parcours internationnal",
        en: "Bachelor’s Degree in Computer Science (International track)",
      },
      place: "Bordeaux, France",
      summary: { fr: "Technologies WEB", en: "WEB Technologies" },
      details: {
        title: { fr: "", en: "" },
        body: { fr: "", en: "" },
      },
      startDate: "09-2025",
      endDate: "06-2026",
      ongoing: false,
    },

    {
      id: "iut",
      title: {
        fr: "Bachelor Universitaire de Technologique (BUT) en Informatique",
        en: "Bachelor Universitaire de Technologie (BUT) in Computer Science",
      },
      place: "Bordeaux, France",
      summary: { fr: "Technologies WEB", en: "WEB Technologies" },
      details: {
        title: {
          fr: "Baccalauréat général avec Mention Bien",
          en: "French Baccalaureate with High Honours",
        },
        body: {
          fr: "Spécialités : Mathématiques et NSI, physique-chimie en 1ere. Section européenne en anglais",
          en: "Subjects: Mathematics and Computer Science (NSI), with Physics and Chemistry 11th grade/Year 12. European Section in English",
        },
      },
      startDate: "09-2026",
      ongoing: true,
    },
  ],

  skills: [
    {
      label: { fr: "Programmation", en: "Programming" },
      items: ["Python", "JavaScript", "SQL", "TypeScript", "Java", "C"],
    },
    {
      label: { fr: "Technologies WEB", en: "WEB Technologies" },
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
  },
};
