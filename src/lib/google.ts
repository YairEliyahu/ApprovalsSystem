import { randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { isEmail, normalizeEmail, normalizeName } from "@/lib/account";
import { getPrisma } from "@/lib/prisma";

const stateCookie = "google_oauth_state";
const googleCerts = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));

export type GoogleProfile = {
  sub: string;
  email: string;
  name: string;
};

export function googleConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export function appOrigin() {
  return (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
}

export function googleRedirectUri() {
  return `${appOrigin()}/api/auth/google/callback`;
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

export async function beginGoogleSignIn() {
  const state = randomBytes(32).toString("base64url");
  const cookieStore = await cookies();
  cookieStore.set(stateCookie, state, cookieOptions(10 * 60));

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID ?? "");
  url.searchParams.set("redirect_uri", googleRedirectUri());
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("state", state);
  url.searchParams.set("prompt", "select_account");
  return url;
}

export async function consumeGoogleState(expected: string | null) {
  const cookieStore = await cookies();
  const saved = cookieStore.get(stateCookie)?.value ?? "";
  cookieStore.delete(stateCookie);
  if (!expected || saved.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(saved), Buffer.from(expected));
}

export async function googleProfileFromCode(code: string): Promise<GoogleProfile | null> {
  const clientId = process.env.GOOGLE_CLIENT_ID ?? "";
  const body = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    redirect_uri: googleRedirectUri(),
    grant_type: "authorization_code",
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) return null;

  const tokens = (await response.json()) as { id_token?: unknown };
  if (typeof tokens.id_token !== "string") return null;

  const { payload } = await jwtVerify(tokens.id_token, googleCerts, {
    issuer: ["https://accounts.google.com", "accounts.google.com"],
    audience: clientId,
  });
  const email = typeof payload.email === "string" ? normalizeEmail(payload.email) : "";
  const sub = typeof payload.sub === "string" ? payload.sub : "";
  if (!sub || !isEmail(email) || payload.email_verified !== true) return null;

  const given = typeof payload.given_name === "string" ? payload.given_name : "";
  const family = typeof payload.family_name === "string" ? payload.family_name : "";
  const combined = typeof payload.name === "string" && payload.name.trim() ? payload.name : `${given} ${family}`;
  return { sub, email, name: normalizeName(combined) || email };
}

export async function linkGoogleUser(profile: GoogleProfile) {
  const prisma = getPrisma();
  const bySub = await prisma.user.findUnique({ where: { googleSub: profile.sub } });
  if (bySub) return bySub;

  const byEmail = await prisma.user.findUnique({ where: { email: profile.email } });
  if (byEmail) {
    if (byEmail.googleSub && byEmail.googleSub !== profile.sub) return null;
    return prisma.user.update({
      where: { id: byEmail.id },
      data: { googleSub: profile.sub },
    });
  }

  return prisma.user.create({
    data: {
      email: profile.email,
      name: profile.name,
      googleSub: profile.sub,
    },
  });
}

export function googleErrorRedirect(code: string) {
  const url = new URL(appOrigin());
  url.searchParams.set("google", code);
  return url;
}

export function googleHomeRedirect() {
  return new URL(appOrigin());
}
