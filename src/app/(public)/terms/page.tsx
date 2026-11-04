import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = { title: "תנאי שימוש" };

export default function TermsPage() {
  return <LegalDocument page="terms" />;
}
