const pieces = [
  { label: "ווב ו-API", value: "Next.js על Node.js" },
  { label: "מסד", value: "PostgreSQL ב-Neon, דרך Prisma" },
  { label: "אזור", value: "פרנקפורט" },
  { label: "קבצים", value: "S3, בשלב המסמכים" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium text-zinc-500">תשתית</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">מערכת אישורים</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        השלד עלה. המסכים וה-API רצים יחד, הסכמה של האישורים מוכנה, והחיבור למסד
        מחכה למחרוזות של Neon.
      </p>
      <ul className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {pieces.map((piece) => (
          <li key={piece.label} className="flex items-center justify-between gap-6 py-3 text-sm">
            <span className="text-zinc-500">{piece.label}</span>
            <span className="font-medium">{piece.value}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
