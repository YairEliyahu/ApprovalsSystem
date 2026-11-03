import { Suspense } from "react";
import { SignInCard } from "@/components/ui/sign-in-card";

export default function Home() {
  return (
    <Suspense>
      <SignInCard />
    </Suspense>
  );
}
