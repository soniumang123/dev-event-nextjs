import { Suspense } from "react";
import EventContent from "./EventContent";

export default function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading event...</div>}>
      <EventContent params={params} />
    </Suspense>
  );
}
