import type { Metadata } from "next";
import { ContactExperience } from "@/components/ContactExperience";

export const metadata: Metadata = {
  title: "Contact SecureNode — Start a Security Audit or Managed SOC",
  description:
    "Connect with SecureNode for VAPT assessments, 24/7 Managed SOC onboarding, Rapid Incident Response (< 30 min triage), Cloud Hardening, and Compliance consulting.",
};

export default function ContactPage() {
  return <ContactExperience />;
}
