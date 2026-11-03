import {
  consumeGoogleState,
  googleErrorRedirect,
  googleHomeRedirect,
  googleProfileFromCode,
  linkGoogleUser,
} from "@/lib/google";
import { createSession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  if (params.get("error")) return Response.redirect(googleErrorRedirect("denied"));

  const code = params.get("code");
  const stateOk = await consumeGoogleState(params.get("state"));
  if (!code || !stateOk) return Response.redirect(googleErrorRedirect("failed"));

  try {
    const profile = await googleProfileFromCode(code);
    const user = profile ? await linkGoogleUser(profile) : null;
    if (!user) return Response.redirect(googleErrorRedirect("failed"));
    await createSession(user.id);
    return Response.redirect(googleHomeRedirect());
  } catch {
    return Response.redirect(googleErrorRedirect("failed"));
  }
}
