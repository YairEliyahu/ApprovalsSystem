import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = { title: "פרטיות" };

export default function PrivacyPage() {
  return <LegalDocument page="privacy" />;
}
