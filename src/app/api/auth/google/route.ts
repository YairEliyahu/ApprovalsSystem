import { beginGoogleSignIn, googleConfigured, googleErrorRedirect } from "@/lib/google";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!googleConfigured()) {
    return Response.redirect(googleErrorRedirect("not_configured"));
  }

  const url = await beginGoogleSignIn();
  return Response.redirect(url);
}
