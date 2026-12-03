import Link from "next/link";
import { CircleCheck, X } from "lucide-react";

// Shows on the profile page after bookin (?booked=1 in URL)
export default function BookingConfirmed() {
  return (
    <div
      role="status" // Screen readers read the msg out when it appears
      className="bg-feedback-success-background text-feedback-success-text font-manrope mb-8 flex items-start gap-3 rounded-xl px-5 py-4"
    >
      <CircleCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
      <div className="flex-1">
        <p className="text-lg font-semibold">Booking confirmed</p>
        <p className="text-sm">
          Your stay is booked. You can view it under{" "}
          <a href="#trips" className="underline">
            Upcoming stays
          </a>
        </p>
      </div>
      {/*"closing" goes to /profile without ?booked=1 in the URL scroll=false keeps the page from jumping to the top */}
      <Link
        href="/profile"
        scroll={false}
        aria-label="Close message"
        className="hover:opacity-70"
      >
        <X className="h-6 w-6" aria-hidden="true" />
      </Link>
    </div>
  );
}
