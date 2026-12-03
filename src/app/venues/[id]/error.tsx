"use client"; // Error pages must be client components

import { useEffect } from "react";
import Button from "../../Components/ui/Button";
import StatusCard from "../../Components/ui/StatusCard";

// Shows instead of a venue page if something throws while rendering it
// f.eks if API is down , header and footer still shows.
export default function VenueError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  // Logs the error in the console for debugging purposes.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusCard
      eyebrow="A little hiccup"
      title="Something went wrong"
      text="We couldn't load this stay right now. Please try again in a moment."
      image="/error-island.png"
      actions={
        <>
          {/* Retry button to attempt reloading the venue page */}
          <Button onClick={() => retry()} variant="primary">
            Try again
          </Button>
          <Button href="/#venues" variant="outline">
            Explore stays
          </Button>
        </>
      }
    />
  );
}
