import { VisitPage, visitMetadata } from "@/components/visit-page";
import { visitRowKeys } from "@/content/venue";

// A row of /visit, served for "/visit?for=<value>" by a rewrite (next.config.ts); requested directly it answers 404
// (src/proxy.ts). Only the H1 and the proof line change.
export const dynamicParams = false;
export const metadata = visitMetadata();

export function generateStaticParams() {
  return visitRowKeys.map((variant) => ({ variant }));
}

export default async function Page({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  return <VisitPage row={variant} />;
}
