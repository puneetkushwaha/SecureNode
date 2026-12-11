import { notFound } from "next/navigation";
import { SOLUTIONS } from "@/data/securenode";
import { SolutionDetailExperience } from "@/components/SolutionDetailExperience";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ id: s.id }));
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const solution = SOLUTIONS.find((s) => s.id === id);
  if (!solution) notFound();

  return <SolutionDetailExperience solution={solution} />;
}
