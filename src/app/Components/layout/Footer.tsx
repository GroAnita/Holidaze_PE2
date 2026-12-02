import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-footer border-border-control border-t p-6 text-center">
      <div className="mb-4 flex flex-col justify-center gap-4 sm:flex-row">
        <section className="flex-1 gap-2 text-left">
          <p className="font-italiana text-hero-accent text-center text-4xl tracking-wider lg:text-left">
            HOLIDAZE
          </p>
        </section>
        <section className="flex flex-col items-center gap-2">
          <p className="text-hero-accent font-playfair-display text-center text-2xl font-bold">
            Popular destinations and
          </p>
          <p className="text-hero-accent font-playfair-display text-center text-xl font-bold">
            unique venues for your next holiday.
          </p>
          <div className="font-manrope flex flex-col items-center gap-2">
            {/* My Links here in the footer are using the home page search: ?q= fills the search , #venues scrolls to the venues section for resulsts. */}
            <Link
              href="/?q=oslo#venues"
              className="text-footer-text hover:underline"
            >
              Popular venues in Oslo
            </Link>
            <Link
              href="/?q=new%20york#venues"
              className="text-footer-text hover:underline"
            >
              Popular venues in New York
            </Link>
            <Link
              href="/?q=cabin#venues"
              className="text-footer-text hover:underline"
            >
              Popular venues in Cosy Cabins
            </Link>
            <Link
              href="/?q=london#venues"
              className="text-footer-text hover:underline"
            >
              Popular venues in London
            </Link>
          </div>
        </section>
        <section className="flex flex-1 flex-col gap-2 text-center lg:text-right">
          <p className="text-hero-text font-playfair-display text-2xl font-bold">
            Information
          </p>
          {/*
            Contact, Terms of Service and Privacy Policy links are "coming soon" pages for now
          */}
          <Link href="/contact" className="text-footer-text hover:underline">
            Contact
          </Link>
          <Link href="/terms" className="text-footer-text hover:underline">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-footer-text hover:underline">
            Privacy Policy
          </Link>
        </section>
      </div>
      <span className="text-footer-text">&copy; 2026 Holidaze</span>
    </footer>
  );
}
