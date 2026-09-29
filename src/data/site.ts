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
  place: TextByLang;
  summary: TextByLang;
  details: DetailSection[];
  startDate: IsoDate;
  endDate?: IsoDate;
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
