import { siteContent } from "@/data/siteContent";
import { DoorCard } from "@/components/DoorCard";

export function DoorGate() {
  return (
    <section>
      <div>
        {siteContent.doors.map((door) => (
          <DoorCard key={door.id} door={door} />
        ))}
      </div>
    </section>
  );
}
