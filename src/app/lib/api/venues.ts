import { apiFetch } from "./client";
import type { Booking, Location, Media, Profile, VenueMeta } from "./types";

export type Venue = {
  id: string;
  name: string;
  description: string;
  media: Media[];
  price: number;
  maxGuests: number;
  rating: number;
  created: string;
  updated: string;
  meta: VenueMeta;
  location: Location;
  bookings?: Booking[]; // only indluded with ?_bookings=true
  owner?: Profile; // Only included with ?_owner=true
};

// Listing endpoints also send meta with page info. isLastPage hides the "load more" button
type VenuesResponse = {
  data: Venue[];
  meta: {
    isFirstPage: boolean;
    isLastPage: boolean;
    currentPage: number;
    previousPage: number | null;
    nextPage: number | null;
    pageCount: number;
    totalCount: number;
  };
};

type GetVenuesOptions = {
  page?: number;
  limit?: number;
  query?: string;
};

export function getVenues({
  page = 1,
  limit = 12,
  query = "",
}: GetVenuesOptions = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    sort: "created",
    sortOrder: "desc",
  });

  // with a search word uses the search endpoint (only match name and description)
  // without one get all venues , newest fist
  if (query) {
    params.set("q", query);

    return apiFetch<VenuesResponse>(`/holidaze/venues/search?${params}`);
  }
  return apiFetch<VenuesResponse>(`/holidaze/venues?${params}`);
}

type VenueResponse = {
  data: Venue;
};

// _bookings booked dates for the calendar. _owner : "Hosted by" and cheking who can edit.
export function getVenue(id: string) {
  return apiFetch<VenueResponse>(
    `/holidaze/venues/${id}?_bookings=true&_owner=true`,
  );
}

export type VenuePayload = {
  name: string;
  description: string;
  media: Media[];
  price: number;
  maxGuests: number;
  meta: VenueMeta;
  location: Partial<Location>; // All location fields are optional when creating a venue
};

export function createVenue(payload: VenuePayload, token: string) {
  return apiFetch<VenueResponse>(`/holidaze/venues`, {
    method: "POST",
    body: payload,
    token,
  });
}

export function updateVenue(id: string, payload: VenuePayload, token: string) {
  return apiFetch<VenueResponse>(`/holidaze/venues/${id}`, {
    method: "PUT",
    body: payload,
    token,
  });
}

// The API answers 204 No content so nothing to return.
export function deleteVenue(id: string, token: string) {
  return apiFetch<void>(`/holidaze/venues/${id}`, {
    method: "DELETE",
    token,
  });
}
