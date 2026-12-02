import { apiFetch } from "./client";
import type {
  RegisterPayload,
  LoginPayload,
  AuthProfile,
  LoginResponseData,
} from "./types";

export function registerUser(payload: RegisterPayload) {
  return apiFetch<{ data: AuthProfile }>("/auth/register", {
    method: "POST",
    body: payload,
  });
}

//?_holidaze=true makes the API inc venueManager in the response.
// So we can know that user is a venue manager.
export function loginUser(payload: LoginPayload) {
  return apiFetch<{ data: LoginResponseData }>("/auth/login?_holidaze=true", {
    method: "POST",
    body: payload,
  });
}
