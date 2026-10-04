import { siteContent } from "@/data/siteContent";
import { DoorCard } from "@/components/doors/DoorCard";

export function DoorGate() {
  return (
    <section className="px-4 py-8 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
        {siteContent.doors.map((door) => (
          <DoorCard key={door.id} door={door} />
        ))}
      </div>
    </section>
  );
}
