"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import Avatar from "../ui/Avatar";
import { logOut } from "../../lib/api/auth/actions";
import type { Media } from "../../lib/api/types";

type UserMenuProps = {
  name: string;
  avatar?: Media;
};

export default function UserMenu({ name, avatar }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Reference to the menu container for detecting outside clicks
  const menuRef = useRef<HTMLDivElement>(null);

  // while menu open , listen for clicks outside and escape key to close the menu
  // it only listens when the menu is open
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      // contains() checks if the clicked element is inside the menu
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    // cleanup event listeners when the menu closes or component unmounts
    // if not they would pile up every time the menu opens
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen} // tells screen readers if the menu is open
        aria-label={`Account menu for ${name}`}
        className="focus-visible:ring-focus-ring rounded-full focus-visible:ring-2 focus-visible:outline-none"
      >
        <Avatar name={name} avatar={avatar} />
      </button>

      {isOpen && (
        <div className="bg-surface border-border-control font-manrope absolute right-0 z-20 mt-2 w-48 rounded-xl border py-2 shadow-lg">
          <p className="text-text-muted truncate px-4 py-2 text-sm">{name}</p>
          <Link
            href="/profile"
            onClick={() => setIsOpen(false)}
            className="text-text-primary hover:bg-background block px-4 py-2"
          >
            My profile
          </Link>
          {/* A form with the logOut server action, that clears the cookies on the server and redirects */}
          <form action={logOut}>
            <button
              type="submit"
              className="text-text-primary hover:bg-background w-full px-4 py-2 text-left"
            >
              Log out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
