// Server only so the key is never sent to the browser
import "server-only";
import { ApiError, type ApiErrorResponse } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
// API_KEY has no NEXT_PUBLIC_ prefix so it is only available on the server
const API_KEY = process.env.API_KEY;

//Same options as fetch(), but body can be any object turned into JSON
// and token adds the Authorization header with a Bearer token.
type ApiFetchOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  token?: string;
};

/**
 * Shared fetch for the Norfoff API. Adds API and token.
 * and throws an ApiError with API`s own message if the response is not ok.
 */
export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { body, token, headers, ...rest } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(API_KEY && { "X-Noroff-API-Key": API_KEY }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  // use the API`s first error message if available, otherwise fallback to response status text.
  // .catch(() => null) handles errors that are not JSON
  if (!response.ok) {
    const errorBody: ApiErrorResponse | null = await response
      .json()
      .catch(() => null);

    throw new ApiError(
      errorBody?.errors?.[0]?.message ?? response.statusText,
      response.status,
      errorBody ?? undefined,
    );
  }

  //204 No content, return undefined as T.
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
