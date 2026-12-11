import { notFound } from "next/navigation";
import { INDUSTRIES } from "@/data/securenode";
import { IndustryDetailExperience } from "@/components/IndustryDetailExperience";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ id: i.id }));
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const industry = INDUSTRIES.find((i) => i.id === id);
  if (!industry) notFound();

  return <IndustryDetailExperience industry={industry} />;
}
