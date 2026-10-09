import { DoorSwitch } from "@/app/DoorSwitch";
import { snippetsToHtml } from "@/features/projects/snippetsToHtml";
import { SnippetsProvider } from "@/features/projects/SnippetsContext";

// Single page: door gate, then the chosen view.

export default async function Home() {
  const snippets = await snippetsToHtml();
  return (
    <main>
      <SnippetsProvider snippets={snippets}>
        <DoorSwitch />
      </SnippetsProvider>
    </main>
  );
}
