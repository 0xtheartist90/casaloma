import { VisitPage, visitMetadata } from "@/components/visit-page";

// The default row of /visit, also for no `for` value or an unknown one. Static, no redirect, no query handling: gclid and
// every other parameter pass through untouched.
export const dynamic = "force-static";
export const metadata = visitMetadata();

export default function Page() {
  return <VisitPage row="default" />;
}
