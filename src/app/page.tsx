import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SignInCard } from "@/components/ui/sign-in-card";
import { profileNeedsDetails } from "@/lib/account";
import { currentUser } from "@/lib/session";

export default async function Home() {
  const user = await currentUser();
  if (user && !profileNeedsDetails(user)) redirect("/documents");

  return (
    <Suspense>
      <SignInCard />
    </Suspense>
  );
}
