import { CaseDetail } from "@/components/workspace/case-detail";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Case detail",
  description: "Review a customer issue, evidence, policy and draft resolution.",
  path: "/workspace/cases",
});

export function generateStaticParams() {
  return [{ id: "new" }];
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CaseDetail id={id} />;
}
