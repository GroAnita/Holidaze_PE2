// How the API error response from Noroff looks like
export type ApiErrorResponse = {
  errors: { message: string }[];
  status?: string;
  statusCode?: number;
};

// An normal Error only has a message. This one also keeps the HTTP status.
// So one can check for 401 and send the user to log in.
export class ApiError extends Error {
  status: number;
  details?: ApiErrorResponse;

  constructor(message: string, status: number, details?: ApiErrorResponse) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export type Media = {
  url: string;
  alt?: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  bio?: string;
  avatar?: Media;
  banner?: Media;
  venueManager?: boolean;
};

export type LoginPayload = {
  email: string;
  password: string;
};

// The logged in user is stored in the session cookie.
// venueManager is always set here since the log in uses ?_holidaze=true
export type AuthProfile = {
  name: string;
  email: string;
  bio?: string;
  avatar?: Media;
  banner?: Media;
  venueManager: boolean;
};

export type LoginResponseData = AuthProfile & {
  accessToken: string;
};

export type VenueMeta = {
  wifi?: boolean;
  parking?: boolean;
  pets?: boolean;
  breakfast?: boolean;
};

export type Location = {
  city: string;
  country: string;
  address?: string;
  zip?: string;
  continent?: string;
  lat?: number;
  lng?: number;
};

// A profile like other endpoints return it
export type Profile = {
  name: string;
  email: string;
  bio?: string;
  avatar?: Media;
  banner?: Media;
  venueManager?: boolean;
};

export type Booking = {
  id: string;
  dateFrom: string; //ISO date string
  dateTo: string;
  guests: number;
  updated: string;
  customer?: Profile; // Only inc when fetched with _customer or as part of _bookings
};
