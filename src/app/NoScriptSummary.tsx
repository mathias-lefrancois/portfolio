import { siteContent } from "@/shared/data/siteContent";

// Without JavaScript the doors cannot open: the essentials, in the static HTML, for those
// visitors and for crawlers that do not run scripts. French, like the rest of the static HTML.

export function NoScriptSummary() {
  const { profile, meta, doors, projects, education, skills, contact } =
    siteContent;
  const titles = siteContent.sectionTitles;
  const lede = doors.find((door) => door.id === "recruiter")?.lede.fr;
  return (
    <noscript>
      <article className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-12">
        <p className="text-front-muted">{meta.noScript}</p>
        <h2 className="text-3xl font-light">{profile.name}</h2>
        <p>{lede}</p>
        <h3 className="mt-4 text-xl">{titles.projects.fr}</h3>
        <ul className="flex flex-col gap-2">
          {projects.map((project) => (
            <li key={project.id}>
              <a href={project.repoUrl} className="underline">
                {project.name.fr}
              </a>
              , {project.context.fr}
            </li>
          ))}
        </ul>
        <h3 className="mt-4 text-xl">{titles.education.fr}</h3>
        <ul className="flex flex-col gap-2">
          {education.map((entry) => (
            <li key={entry.id}>
              {entry.title.fr}, {entry.place}
            </li>
          ))}
        </ul>
        <h3 className="mt-4 text-xl">{titles.skills.fr}</h3>
        <ul className="flex flex-col gap-2">
          {skills.map((group) => (
            <li key={group.label.fr}>
              {group.label.fr} : {group.items.join(", ")}
            </li>
          ))}
        </ul>
        <h3 className="mt-4 text-xl">{titles.contact.fr}</h3>
        <p>
          <a href={`mailto:${contact.email}`} className="underline">
            {contact.email}
          </a>
        </p>
      </article>
    </noscript>
  );
}
