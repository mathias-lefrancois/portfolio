import type { DoorId } from "@/shared/data/types";
import { DoorProvider } from "@/shared/door/DoorContext";
import { DoorSwitch } from "@/app/DoorSwitch";
import { NoScriptSummary } from "@/app/NoScriptSummary";
import { snippetsToHtml } from "@/features/projects/snippetsToHtml";
import { SnippetsProvider } from "@/features/projects/SnippetsContext";

// The whole site, opened on the gate or on the door whose address was loaded.
// Moving between doors afterwards only changes the address: this stays mounted.

type SiteProps = {
  door: DoorId | null;
};

export async function Site({ door }: SiteProps) {
  const snippets = await snippetsToHtml();
  return (
    <DoorProvider initialDoor={door}>
      <SnippetsProvider snippets={snippets}>
        <DoorSwitch />
      </SnippetsProvider>
      {/* A door's own address already holds its content in the HTML. */}
      {door === null && <NoScriptSummary />}
    </DoorProvider>
  );
}
