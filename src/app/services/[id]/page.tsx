import { notFound } from "next/navigation";
import { SERVICES } from "@/data/securenode";
import { ServiceDetailExperience } from "@/components/ServiceDetailExperience";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ id: s.id }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = SERVICES.find((s) => s.id === id);
  if (!service) notFound();

  return <ServiceDetailExperience service={service} />;
}
