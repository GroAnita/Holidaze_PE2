import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProfile } from "../../../lib/api/auth/session";
import { getVenue } from "../../../lib/api/venues";
import { ApiError } from "../../../lib/api/types";
import { nightsBetween } from "../../../lib/format";
import StayReview from "../../../Components/booking/StayReview";
import StaySummaryCard from "../../../Components/booking/StaySummaryCard";

export const metadata: Metadata = { title: "Confirm your booking" };

// Match "YYYY-MM-DD" date format set in the URL from venue page.
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

export default function BookPage({
  params,
  searchParams,
}: PageProps<"/venues/[id]/book">) {
  return (
    <main className="mx-auto w-full max-w-300 px-4 py-8">
      <Suspense fallback={<p>Loading...</p>}>
        <BookContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

// The stay details comes in the URL from the Reserve Button.
// Page still works after reload. Inside Suspense because it reads the URL and cookies.
async function BookContent({
  params,
  searchParams,
}: Pick<PageProps<"/venues/[id]/book">, "params" | "searchParams">) {
  const { id } = await params;
  const { from, to, guests: guestsParam } = await searchParams;

  const session = await getProfile();
  if (!session) redirect("/login");

  const backHref = `/venues/${id}#your-stay`;
  const guests = Number(guestsParam);

  // Bad or missing values in the URL → send them back to pick again
  if (
    typeof from !== "string" ||
    typeof to !== "string" ||
    !isoDate.test(from) ||
    !isoDate.test(to) ||
    to <= from ||
    !Number.isInteger(guests) ||
    guests < 1
  ) {
    redirect(backHref);
  }

  let venue;
  try {
    venue = (await getVenue(id)).data;
  } catch (error) {
    // 404 Venue doesnt exist, 400 id isnt valid. Both show the custom 404 page.
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400)
    ) {
      notFound();
    }
    throw error;
  }

  // Can only be checked after fetching the venue
  if (guests > venue.maxGuests) redirect(backHref);

  const nights = nightsBetween(from, to);
  const total = nights * venue.price;

  return (
    <div className="font-manrope">
      <Link
        href={backHref}
        className="text-brand flex w-fit items-center gap-2 underline underline-offset-4"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        Back to booking details
      </Link>

      <h1 className="font-playfair-display text-brand mt-4 text-4xl md:text-5xl">
        One step closer to your getaway.
      </h1>
      <p className="text-text-muted mt-2 text-lg">
        Review your stay and confirm your booking.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[3fr_2fr]">
        <StayReview
          venue={venue}
          from={from}
          to={to}
          nights={nights}
          guests={guests}
        />

        {/* Right: summary + confirm */}
        <div className="flex flex-col gap-6">
          <StaySummaryCard
            venue={venue}
            from={from}
            to={to}
            nights={nights}
            guests={guests}
            total={total}
          />

          <section className="bg-hero-panel flex items-center justify-between gap-4 overflow-hidden rounded-3xl px-8 py-6">
            <p className="font-playfair-display text-hero-text text-2xl">
              Your little escape awaits.
            </p>
            {/* Decorative image only for decoration */}
            <Image
              src="/not-found-island.png"
              alt=""
              width={160}
              height={128}
              className="h-auto w-32 shrink-0"
            />
          </section>

          <Link
            href="/contact"
            className="text-link text-center underline underline-offset-4"
          >
            Need help? Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
