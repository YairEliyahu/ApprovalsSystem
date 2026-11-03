import { profileNeedsDetails } from "@/lib/account";
import { currentUser } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return Response.json({ user: null });
  return Response.json({
    user: { name: user.name, email: user.email, needsProfile: profileNeedsDetails(user) },
  });
}
