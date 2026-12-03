import type { ProfileDetails } from "../../lib/api/profiles";
import Avatar from "../ui/Avatar";
import { Pencil } from "lucide-react";
import Button from "../ui/Button";
import Image from "next/image";

type ProfileHeaderProps = {
  profile: ProfileDetails;
};

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Banner only shows if the user has added one. preload because it's the first large image on the page */}
      {profile.banner?.url && (
        <div className="relative h-40 w-full overflow-hidden rounded-xl sm:h-56">
          <Image
            src={profile.banner.url}
            alt={profile.banner.alt || `${profile.name}'s banner`}
            fill
            sizes="(min-width: 1200px) 1200px, 100vw"
            preload
            className="object-cover"
          />
        </div>
      )}
      <section className="bg-surface border-brand font-manrope flex flex-col items-center gap-6 rounded-xl border-2 p-6 shadow-[6px_6px_0_var(--holidaze-brand)] sm:flex-row">
        <Avatar
          name={profile.name}
          avatar={profile.avatar}
          className="h-28 w-28 text-3xl"
        />

        <div className="text-center sm:text-left">
          <h1 className="font-italiana text-text-primary text-3xl tracking-wider">
            {profile.name}
          </h1>
          <p className="text-text-muted text-sm">
            {profile.venueManager ? "Venue Manager" : "Guest"}
          </p>
          <p className="text-text-muted text-sm">{profile.email}</p>
        </div>

        <p
          className={`flex-1 text-center ${
            profile.bio
              ? "font-italiana text-text-primary text-xl tracking-wide"
              : "text-text-muted text-sm"
          }`}
        >
          {profile.bio || "No bio yet. Tell people a little about yourself."}
        </p>
        <Button href="/profile/edit" className="flex items-center gap-2">
          <Pencil className="h-4 w-4" aria-hidden="true" />
          Edit Profile
        </Button>
      </section>
    </div>
  );
}
