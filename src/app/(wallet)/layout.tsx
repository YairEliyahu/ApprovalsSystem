import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/app-header";
import { HomeScreenPrompt } from "@/components/home-screen-prompt";
import { SiteFooter } from "@/components/site-footer";
import { profileNeedsDetails } from "@/lib/account";
import { currentUser } from "@/lib/session";

export default async function WalletLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user || profileNeedsDetails(user)) redirect("/");

  return (
    <div className="flex min-h-full flex-1 flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      <AppHeader name={user.name} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
      <HomeScreenPrompt />
      <SiteFooter />
    </div>
  );
}
