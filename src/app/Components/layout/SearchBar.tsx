import Form from "next/form";
import { Search } from "lucide-react";
import Button from "../ui/Button";

export default function SearchBar() {
  {
    /* next/form with action="/" sends the search to the home page as ?q=... in the URL,
    without a full page reload. scroll={false} keeps the page from jumping to the top */
  }
  return (
    <Form
      action="/"
      scroll={false}
      className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3"
    >
      <label
        htmlFor="search"
        className="font-playfair-display text-text-primary text-lg font-bold tracking-wide"
      >
        Find somewhere worth staying
      </label>
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <input
          id="search"
          // name="q" becomes ?q= in the URL, which the home page reads to the search
          name="q"
          type="search"
          placeholder="Search for a venue"
          className="bg-surface border-border-control text-text-primary focus:ring-focus-ring flex-1 rounded-lg border px-4 py-2 outline-none focus:ring-2"
        />
        <Button
          type="submit"
          variant="primary"
          className="border-brand text-brand flex items-center justify-center gap-2 border-2 font-bold"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Find your destination
        </Button>
      </div>
    </Form>
  );
}
