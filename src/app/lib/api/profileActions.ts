"use server";
import { redirect } from "next/navigation";
import { getProfile, getToken, updateSessionProfile } from "./auth/session";
import { updateProfile, type ProfilePayload } from "./profiles";
import { ApiError } from "./types";
import type { FormState } from "./auth/actions";

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

// new URL() trows on invalid text. it also only allows http and https protocols.
function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function updateProfileAction(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const token = await getToken();
  const session = await getProfile();
  if (!token || !session) redirect("/login");

  const avatarUrl = getText(formData, "avatarUrl");
  const bannerUrl = getText(formData, "bannerUrl");
  const bio = getText(formData, "bio");
  // checkbox only sent when checked.
  const venueManager = formData.has("venueManager");
  // Values sent back to refill the form in case of errors.
  const values = {
    avatarUrl,
    bio,
    bannerUrl,
    venueManager: venueManager ? "on" : "",
  };

  const errors: Record<string, string> = {};
  if (avatarUrl && !isValidUrl(avatarUrl)) {
    errors.avatarUrl = "Please enter a valid Image URL (https:// or http://).";
  }
  if (bannerUrl && !isValidUrl(bannerUrl)) {
    errors.bannerUrl = "Please enter a valid Image URL (https:// or http://).";
  }
  // Api allows bio up to 160 characters.
  if (bio && bio.length > 160) {
    errors.bio = "Bio must be 160 characters or less.";
  }
  if (Object.keys(errors).length > 0) return { errors, values };
  const payload: ProfilePayload = {
    bio,
    venueManager,
  };

  // Only includes the avatar in the payload if the avatarUrl is provided. same for banner
  if (avatarUrl) {
    payload.avatar = {
      url: avatarUrl,
      alt: `${session.name}'s profile picture`,
    };
  }

  if (bannerUrl) {
    payload.banner = {
      url: bannerUrl,
      alt: `${session.name}'s banner image`,
    };
  }
  try {
    const { data } = await updateProfile(session.name, payload, token);
    // Update cookie too, so that the header shows the new avatar without needing a page reload.
    await updateSessionProfile({
      ...session,
      bio: data.bio,
      avatar: data.avatar,
      banner: data.banner,
      venueManager: Boolean(data.venueManager),
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/login");
    return {
      message:
        error instanceof ApiError
          ? error.message
          : "Could not save your profile. Please try again.",
      values,
    };
  }
  redirect("/profile");
}
