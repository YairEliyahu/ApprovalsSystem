import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SignInCard } from "@/components/ui/sign-in-card";
import { profileNeedsDetails } from "@/lib/account";
import { currentUser } from "@/lib/session";

export default async function Home() {
  const user = await currentUser();
  if (user && !profileNeedsDetails(user)) redirect("/documents");

  return (
    <div className="flex min-h-full flex-1 flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      <Suspense>
        <SignInCard />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
