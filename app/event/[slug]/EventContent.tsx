import { Suspense } from "react";
import EventDetails from "@/app/components/EventDetail";

const EventDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <EventDetails params={params} />
      </Suspense>
    </main>
  );
};

export default EventDetailsPage;