import { getVenues } from "./lib/api/venues";
import { Suspense } from "react";
import Hero from "./Components/layout/Hero";
import Link from "next/link";
import VenueGrid from "./Components/venue/VenueGrid";
import SearchBar from "./Components/layout/SearchBar";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <div className="bg-background flex flex-1 flex-col font-sans">
      <Hero />
      <main className="mx-auto w-full max-w-300 px-4 py-8">
        <SearchBar />
        {/* id="venues" lets the footer links and searchBar jump here with #venues. */}
        <section id="venues" className="mt-12 scroll-mt-8">
          <Suspense fallback={<p>Loading venues...</p>}>
            <VenueList searchParams={searchParams} />
          </Suspense>
        </section>
      </main>
    </div>
  );
}

// reads ?q= from the URL , set by serachBar or the footer links with #venues.
async function VenueList({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const { q } = await searchParams;
  // q could be a string, an array (?q=a&q=b) or missing.
  const query = typeof q === "string" ? q.trim() : "";
  const { data: venues, meta } = await getVenues({ query });

  return (
    <>
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-feedback-success-text font-manrope text-2xl font-bold">
          {query ? `Results for "${query}"` : "Explore stays"}
        </h2>
        {/* Stays at the same place on the page instead of jumping to the top */}
        {query && (
          <Link href="/" scroll={false} className="text-link underline">
            Clear search
          </Link>
        )}
      </div>

      {venues.length === 0 ? (
        <p className="text-text-muted">
          No venues found. Try another place or name.
        </p>
      ) : (
        <VenueGrid
          key={query}
          initialVenues={venues}
          initialIsLastPage={meta.isLastPage}
          // A new key when the seach changes make React start VenueGrid fresh so it doesn't reuse the previous list.
          query={query}
        />
      )}
    </>
  );
}
