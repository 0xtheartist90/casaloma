import { EventsPage, eventsMetadata } from "@/components/events-page";
import { eventsRowKeys } from "@/content/venue";

// A row of /events, served for "/events?for=<value>" by a rewrite (next.config.ts); requested directly it answers 404
// (src/proxy.ts). Only the H1 changes.
export const dynamicParams = false;
export const metadata = eventsMetadata();

export function generateStaticParams() {
  return eventsRowKeys.map((variant) => ({ variant }));
}

export default async function Page({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  return <EventsPage row={variant} />;
}
