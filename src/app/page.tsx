import { DoorSwitch } from "@/components/doors/DoorSwitch";
import { snippetsToHtml } from "@/lib/snippetsToHtml";
import { SnippetsProvider } from "@/contexts/SnippetsContext";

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
