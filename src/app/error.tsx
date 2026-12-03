"use client"; // Error pages must be client components

import { useEffect } from "react";
import Button from "./Components/ui/Button";
import StatusCard from "./Components/ui/StatusCard";

// Shows instead of a page if something throws while rendering it
// f.eks if API is down , header and footer still shows.
export default function Error({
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
      text="We couldn't load this page right now. Please try again in a moment."
      image="/error-island.png"
      actions={
        <>
          <Button onClick={() => retry()} variant="primary">
            Try again
          </Button>
          <Button href="/" variant="outline">
            Back to home
          </Button>
        </>
      }
    />
  );
}
