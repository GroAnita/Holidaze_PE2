"use server";
import { redirect } from "next/navigation";
import { getToken } from "./auth/session";
import { createBooking } from "./bookings";
import { ApiError } from "./types";
import type { FormState } from "./auth/actions";

export async function createBookingAction(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const token = await getToken();
  if (!token) redirect("/login");

  const venueId = String(formData.get("venueId") ?? "");
  const dateFrom = String(formData.get("dateFrom") ?? "");
  const dateTo = String(formData.get("dateTo") ?? "");
  const guests = Number(formData.get("guests"));

  // check again on the server. the form also checks, but data from browser can be manipulated.
  // Dates are ISO strings (2026-12-31...) sorts correctly when compared as strings.
  if (!venueId || !dateFrom || !dateTo || dateTo <= dateFrom) {
    return { message: "Please choose your arrival and departure dates." };
  }
  if (!Number.isInteger(guests) || guests < 1) {
    return { message: "Please choose how many guests." };
  }
  // A unchecked checkbox is not sent, so has() tells if the user accepted the terms.
  if (!formData.has("terms")) {
    return { message: "Please accept the Terms of Service to continue." };
  }

  try {
    await createBooking({ venueId, dateFrom, dateTo, guests }, token);
  } catch (error) {
    // Token expired or invalid, redirect to login.
    if (error instanceof ApiError && error.status === 401) redirect("/login");
    return {
      message:
        error instanceof ApiError
          ? error.message
          : "Could not complete the booking. Please try again.",
    };
  }

  //Outside try/catch because redirect() works by throwing.
  // ?booked=1 shows the booking confirmed message on the profile page.
  redirect("/profile?booked=1");
}
