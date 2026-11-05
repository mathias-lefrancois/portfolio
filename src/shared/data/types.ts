// Content model: every type behind siteContent.

// Arrays are the source; types are derived from them.
export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];
// Each language written in itself.
export const LANGUAGES_NAMES: Record<Lang, string> = {
  fr: "Français",
  en: "English",
};

export type LangLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";

export type CodeLang = "ts" | "sql" | "java" | "python";

export type Snippet = {
  lang: CodeLang;
  source: string;
  file: string;
  startLine: number;
};

export type DetailItem = TextByLang & { code?: Snippet };

export type TextByLang = Record<Lang, string>;

export type IsoDate = string; // "2026-04" or "2027-01-18"

export type DetailKind = "done" | "regret" | "todo";

export type DetailSection = {
  title: TextByLang;
  kind?: DetailKind; // absent: "done"
  items: DetailItem[];
};

type Demo =
  | { kind: "link"; url: string }
  | { kind: "video"; src: TextByLang; poster: TextByLang };

export type ProjectImage = {
  src: string; // path in public/
  alt: TextByLang;
  caption: TextByLang;
};

export type ProjectType = "perso" | "uni";
export const PROJECT_TYPE_NAMES: Record<ProjectType, TextByLang> = {
  perso: { fr: "Projet personnel", en: "Personal project" },
  uni: { fr: "Projet universitaire", en: "University project" },
};

export type Project = {
  id: string;
  type: ProjectType;
  name: TextByLang;
  context: TextByLang;
  summary: TextByLang;
  story: TextByLang;
  details: DetailSection[];
  image: ProjectImage;
  stack: string[];
  demo?: Demo; // absent: "coming soon"
  repoUrl: string;
  startDate: IsoDate;
  endDate?: IsoDate;
  ongoing: boolean; // no endDate and false: single date
};

// base: facts only; summary: + summary; details: everything.
export type Depth = "base" | "summary" | "details";

export type SectionId =
  | "education"
  | "projects"
  | "skills"
  | "contact"
  | "story"
  | "storyEducation"
  | "storyProjects";

export const DOORS = ["recruiter", "dev", "curious"] as const;
export type DoorId = (typeof DOORS)[number];

export type Door = {
  id: DoorId;
  name: TextByLang; // short, for the header switch
  label: TextByLang;
  sub: TextByLang;
  lede: TextByLang;
  facts?: TextByLang[];
  depth: Depth;
  sections: SectionId[]; // display order
};

export type Education = {
  id: string;
  title: TextByLang;
  place: string;
  summary: TextByLang;
  story: TextByLang;
  details?: TextByLang;
  startDate: IsoDate;
  endDate?: IsoDate;
  ongoing: boolean;
};

export type SkillGroup = {
  label: TextByLang;
  items: string[];
};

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
  present: TextByLang;
  languages: TextByLang;
  native: TextByLang;
  home: TextByLang;
  seeDetails: TextByLang;
  allDetails: TextByLang;
  videoDemo: TextByLang;
  copyAddress: TextByLang;
  addressCopied: TextByLang;
  language: TextByLang; // label of the FR / EN switch
  doorSwitch: TextByLang;
  contents: TextByLang;
  skipIntro: TextByLang;
  demo: TextByLang;
  comingSoon: TextByLang;
  close: TextByLang; // shared by every dialog
  github: string; // brand name, not translated
  gate: { prompt: TextByLang };
  notFound: { title: TextByLang; back: TextByLang };
  cv: { button: string; byLang: Record<Lang, TextByLang> };
};

export type Profile = {
  name: string;
};

// French only: Google and link previews read the static HTML.
export type Meta = {
  siteUrl: string;
  title: string;
  description: string;
  jobTitle: string; // for search engines' structured data
  noScript: string; // opens the summary shown without JavaScript
};

// Legal notice and analytics information, in the footer of every door's page.
export type Legal = {
  title: TextByLang;
  publisher: TextByLang; // followed by the contact address
  host: TextByLang;
  analytics: TextByLang;
};

export type SiteContent = {
  ui: UiText;
  profile: Profile;
  meta: Meta;
  doors: Door[];
  projects: Project[];
  education: Education[];
  skills: SkillGroup[];
  languages: LanguageSkill[];
  contact: Contact;
  sectionTitles: Record<SectionId, TextByLang>;
  story: TextByLang[];
  legal: Legal;
  cvFiles: Record<Lang, string>;
};
