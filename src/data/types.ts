export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const LANGUAGES_NAMES: Record<Lang, string> = {
  fr: "Français",
  en: "English",
};

export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

export type TextByLang = Record<Lang, string>;

export type IsoDate = string;

export type DetailSection = {
  title: TextByLang;
  items: TextByLang[];
};

export type Project = {
  id: string;
  name: TextByLang;
  context: TextByLang;
  summary: TextByLang;
  details: DetailSection[];
  stack: string[];
  demoUrl?: string;
  repoUrl: string;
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

export const DOORS = ["recruiter", "dev", "curious"] as const;
export type DoorId = (typeof DOORS)[number];

export type Door = {
  id: DoorId;
  name: TextByLang;
  wordsAndTime: TextByLang;
  label: TextByLang;
  sub: TextByLang;
  description: TextByLang;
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

export type UiText = {
  theme: Record<Theme, TextByLang>;
  present: TextByLang;
  languages: TextByLang;
  native: TextByLang;
  seeDetails: TextByLang;
  demo: TextByLang;
  comingSoon: TextByLang;
  github: string;
  gate: { title: TextByLang; subtitle: TextByLang };
  cv: { button: string; title: TextByLang; close: TextByLang };
};

export type Profile = {
  name: string;
};

export type SiteContent = {
  ui: UiText;
  profile: Profile;
  doors: Door[];
  projects: Project[];
  education: Education[];
  skills: SkillGroup[];
  languages: LanguageSkill[];
  contact: Contact;
  sectionTitles: Record<SectionId, TextByLang>;
  story: TextByLang[];
  cvFiles: Record<Lang, string>;
};
