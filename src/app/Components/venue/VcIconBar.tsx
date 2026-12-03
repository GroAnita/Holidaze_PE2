import { Utensils, ParkingCircle, PawPrint, Wifi } from "lucide-react";
import type { VenueMeta } from "../../lib/api/types";

type VcIconBarProps = {
  meta: VenueMeta;
};

// Small amenity icons on the venue cards. Only the amenities the venue has are shown.
// aria-label gives each icon a name for screen readers, since there's no visible text
export default function VcIconBar({ meta }: VcIconBarProps) {
  return (
    <div className="flex space-x-2">
      {meta.wifi && <Wifi className="h-5 w-5" role="img" aria-label="WiFi" />}
      {meta.parking && (
        <ParkingCircle className="h-5 w-5" role="img" aria-label="Parking" />
      )}
      {meta.pets && (
        <PawPrint className="h-5 w-5" role="img" aria-label="Pets allowed" />
      )}
      {meta.breakfast && (
        <Utensils
          className="h-5 w-5"
          role="img"
          aria-label="Breakfast included"
        />
      )}
    </div>
  );
}
