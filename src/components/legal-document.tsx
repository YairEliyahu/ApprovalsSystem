"use client";

import { useLocale } from "@/components/locale-provider";
import type { LegalPage } from "@/i18n/legal";
import { legalCopy } from "@/i18n/legal";

function LinkedText({ text }: { text: string }) {
  return text.split(/(https:\/\/yetech\.dev\/)/).map((part) =>
    part === "https://yetech.dev/" ? (
      <a key={part} href={part} className="text-indigo-700 underline underline-offset-4">
        yetech.dev
      </a>
    ) : (
      part
    ),
  );
}

export function LegalDocument({ page }: { page: "terms" | "privacy" | "accessibility" }) {
  const { locale } = useLocale();
  const document: LegalPage = legalCopy[locale][page];

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900">{document.title}</h1>
      <p className="mt-2 text-sm text-gray-500">{document.updated}</p>
      <div className="mt-8 space-y-8">
        {document.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-gray-900">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-7 text-gray-700">
                <LinkedText text={paragraph} />
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
