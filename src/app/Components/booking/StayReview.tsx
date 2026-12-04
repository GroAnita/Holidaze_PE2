import type { Venue } from "../../lib/api/venues";
import { formatDate, pluralize, toLocalDate } from "../../lib/format";

// Display names for the amenities
const amenityLabels = {
  wifi: "Wi-Fi",
  parking: "Parking",
  breakfast: "Breakfast",
  pets: "Pets allowed",
} as const;

type StayReviewProps = {
  venue: Venue;
  from: string;
  to: string;
  nights: number;
  guests: number;
};

export default function StayReview({
  venue,
  from,
  to,
  nights,
  guests,
}: StayReviewProps) {
  // Object.keys() will return string[], so "as" tells TS these are the amenities keys.
  // Keep the ones the venue has and turn them into display names.
  const amenities = (
    Object.keys(amenityLabels) as (keyof typeof amenityLabels)[]
  )
    .filter((key) => venue.meta[key])
    .map((key) => amenityLabels[key]);

  return (
    <section className="bg-surface rounded-3xl p-6 md:p-10">
      <h2 className="font-playfair-display text-brand text-3xl">
        Review your stay
      </h2>

      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="text-text-muted text-sm">Check-in</dt>
          <dd className="text-text-primary text-lg">
            {formatDate(toLocalDate(from))}
          </dd>
        </div>
        <div>
          <dt className="text-text-muted text-sm">Check-out</dt>
          <dd className="text-text-primary text-lg">
            {formatDate(toLocalDate(to))}
          </dd>
        </div>
        <div>
          <dt className="text-text-muted text-sm">Length of stay</dt>
          <dd className="text-text-primary text-lg">
            {pluralize(nights, "night")}
          </dd>
        </div>
        <div>
          <dt className="text-text-muted text-sm">Guests</dt>
          <dd className="text-text-primary text-lg">
            {pluralize(guests, "guest")}
          </dd>
        </div>
      </dl>

      <hr className="border-border-subtle my-8" />

      <h3 className="text-brand text-sm font-semibold tracking-[0.3em] uppercase">
        Good to know
      </h3>
      <ul className="text-text-primary mt-4 flex flex-col gap-2">
        <li>Up to {pluralize(venue.maxGuests, "guest")} at this venue</li>
        {amenities.length > 0 && <li>Includes: {amenities.join(", ")}</li>}
        {venue.location.address && <li>Address: {venue.location.address}</li>}
        <li>Payment is made directly to the host at check-in.</li>
      </ul>
    </section>
  );
}
