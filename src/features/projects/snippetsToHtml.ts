import { codeToHtml } from "shiki";
import { siteContent } from "@/shared/data/siteContent";

export async function snippetsToHtml(): Promise<Record<string, string>> {
  const htmlBySource: Record<string, string> = {};
  for (const project of siteContent.projects) {
    for (const detail of project.details) {
      for (const item of detail.items) {
        if (item.code) {
          htmlBySource[item.code.source] = await codeToHtml(item.code.source, {
            lang: item.code.lang,
            themes: { light: "github-light", dark: "github-dark" },
            defaultColor: false,
          });
        }
      }
    }
  }
  return htmlBySource;
}
