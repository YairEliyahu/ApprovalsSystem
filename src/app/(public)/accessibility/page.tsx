import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = { title: "נגישות" };

export default function AccessibilityPage() {
  return <LegalDocument page="accessibility" />;
}