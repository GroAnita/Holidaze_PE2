import Image from "next/image";
import type { Venue } from "../../lib/api/venues";
import {
  formatDate,
  formatPrice,
  pluralize,
  toLocalDate,
} from "../../lib/format";
import BookingConfirmForm from "./BookingConfirmForm";

type StaySummaryCardProps = {
  venue: Venue;
  from: string;
  to: string;
  nights: number;
  guests: number;
  total: number;
};

export default function StaySummaryCard({
  venue,
  from,
  to,
  nights,
  guests,
  total,
}: StaySummaryCardProps) {
  const image = venue.media[0];
  const place = [venue.location.city, venue.location.country]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="bg-surface rounded-3xl p-6">
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <Image
          src={image?.url ?? "/gallery-placeholder.png"}
          alt={image?.alt || venue.name}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
      <h2 className="font-playfair-display text-brand mt-4 text-3xl">
        {venue.name}
      </h2>
      {place && <p className="text-text-muted">{place}</p>}
      <p className="text-text-primary mt-3">
        {formatDate(toLocalDate(from))} – {formatDate(toLocalDate(to))} ·{" "}
        {pluralize(guests, "guest")}
      </p>

      <div className="border-border-subtle text-text-primary mt-4 flex justify-between border-b pb-4">
        <span>
          {formatPrice(venue.price)} × {pluralize(nights, "night")}
        </span>
        <span>{formatPrice(total)}</span>
      </div>
      <div className="font-playfair-display text-text-primary flex justify-between pt-4 text-2xl">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      <BookingConfirmForm
        venueId={venue.id}
        dateFrom={from}
        dateTo={to}
        guests={guests}
        total={total}
      />
    </section>
  );
}
