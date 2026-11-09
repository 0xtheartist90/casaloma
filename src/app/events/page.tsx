import { EventsPage, eventsMetadata } from "@/components/events-page";

// The default row of /events, also for no `for` value or an unknown one. Static, no redirect, no query handling: gclid and
// every other parameter pass through untouched, and Tripleseat's script reads them from the address.
export const dynamic = "force-static";
export const metadata = eventsMetadata();

export default function Page() {
  return <EventsPage row="default" />;
}
