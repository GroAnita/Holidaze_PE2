//Stops this file from being importet in client node. so cookies are only handled on the server side.
import "server-only";
import { cookies } from "next/headers";
import type { AuthProfile } from "../types";

const TOKEN_COOKIE = "holidaze_token";
const PROFILE_COOKIE = "holidaze_profile";

// secure: only sent over HTTPS in production.
//sameSite lax: the cookie is not sent with requests from other sites, sercurity.
const cookieOptions = {
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 1 week in seconds
};

export async function setSession(token: string, profile: AuthProfile) {
  const cookieStore = await cookies();
  // httpOnly: JS in the browser cannot access this cookie.
  cookieStore.set(TOKEN_COOKIE, token, { ...cookieOptions, httpOnly: true });
  cookieStore.set(PROFILE_COOKIE, JSON.stringify(profile), {
    ...cookieOptions,
    httpOnly: false,
  });
}

export async function getToken() {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value;
}

// Returns the logged in user from the cookie, or null if not logged in
export async function getProfile(): Promise<AuthProfile | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(PROFILE_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthProfile;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  cookieStore.delete(PROFILE_COOKIE);
}

// is called after editing the profile so header shows the new avatar straight away.
export async function updateSessionProfile(profile: AuthProfile) {
  const cookieStore = await cookies();
  cookieStore.set(PROFILE_COOKIE, JSON.stringify(profile), {
    ...cookieOptions,
    httpOnly: false,
  });
}
