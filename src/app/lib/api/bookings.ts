import { apiFetch } from "./client";
import type { Booking } from "./types";
import type { Venue } from "./venues";

// A booking with a venue inc (when fetched with _venue=true)
export type BookingWithVenue = Booking & {
  venue?: Venue;
};

export function getMyBookings(name: string, token: string) {
  const params = new URLSearchParams({
    // _venue inc venue details so My trips page can show venue info.
    _venue: "true",
    // sort by dateForm ascending, next trip first.
    sort: "dateFrom",
    sortOrder: "asc",
    // fetch up to 100 bookings to avoid pagination for My trips page.
    limit: "100",
  });
  return apiFetch<{ data: BookingWithVenue[] }>(
    //make sure username is safe to put in the URL. encodeURIComponent handles this.
    `/holidaze/profiles/${encodeURIComponent(name)}/bookings?${params}`,
    { token },
  );
}

export type BookingPayload = {
  dateFrom: string;
  dateTo: string;
  guests: number;
  venueId: string;
};

export function createBooking(payload: BookingPayload, token: string) {
  return apiFetch<{ data: Booking }>(`/holidaze/bookings`, {
    token,
    method: "POST",
    body: payload,
  });
}
