import Image from "next/image";
import type { Venue } from "../../lib/api/venues";
import { formatPrice } from "../../lib/format";
import VcIconBar from "./VcIconBar";
import Button from "../ui/Button";

type VenueCardProps = {
  venue: Venue;
};

export default function VenueCard({ venue }: VenueCardProps) {
  const image = venue.media[0]; // The first photo is the card image. Falls back to a placeholder if the venue has none

  return (
    <article className="bg-surface flex h-full flex-col overflow-hidden rounded-xl">
      <div className="relative aspect-16/10 w-full">
        <Image
          src={image?.url ?? "/gallery-placeholder.png"}
          alt={image?.alt || venue.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-text-primary font-playfair-display text-2xl">
            {venue.name}
          </h3>
          <VcIconBar meta={venue.meta} />
        </div>

        <p className="font-manrope text-text-primary mt-2 flex items-baseline gap-2">
          <span className="font-semibold tracking-wide">
            {venue.location.city}
          </span>
          <span className="text-xs uppercase">{venue.location.country}</span>
        </p>

        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            <p className="text-text-primary text-sm">Price/night</p>
            <p className="font-manrope text-text-primary text-lg font-semibold">
              {formatPrice(venue.price)}
            </p>
          </div>
          <Button
            href={`/venues/${venue.id}`}
            aria-label={`View stay at ${venue.name}`}
          >
            View stay
          </Button>
        </div>
      </div>
    </article>
  );
}
