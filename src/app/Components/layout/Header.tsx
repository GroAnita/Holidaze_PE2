import Link from "next/link";
import { getProfile } from "../../lib/api/auth/session";
import UserMenu from "./UserMenu";

// Server component reads the logic cookie to show either user menu or login link
// this is why layout.tsx wraps it in Suspense.
export default async function Header() {
  const profile = await getProfile();
  return (
    <header className="bg-background p-4">
      <section className="flex items-center justify-between">
        <Link
          href="/"
          className="brand-logo text-5xl"
          aria-label="Holidaze home"
        >
          <span className="text-feedback-success-text font-italiana font-normal tracking-wider">
            HOLIDAZE
          </span>
          {/* Bouncing dot, animated in globals.css (stops if the user prefers reduced motion) */}
          <span className="brand-dot" aria-hidden="true" />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-4">
          <Link
            href="/#venues"
            className="text-feedback-success-text font-playfair-display"
          >
            Explore
          </Link>
          {/* UserMenu is a client component because the dropdown needs to open and close */}
          {profile ? (
            <UserMenu name={profile.name} avatar={profile.avatar} />
          ) : (
            <Link
              href="/login"
              className="text-feedback-success-text font-playfair-display"
            >
              Log In
            </Link>
          )}
        </nav>
      </section>
    </header>
  );
}
