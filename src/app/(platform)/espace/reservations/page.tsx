import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { countDays } from "@/lib/reservations/rules";
import ReservationCalendarClient from "@/components/platform/ReservationCalendarClient";

export default async function ReservationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();

  if (!profile) redirect("/login");

  // Get user's vehicle ownerships
  const { data: ownerships } = await supabase
    .from("vehicle_ownerships")
    .select("vehicle_id, color, vehicles (id, name, brand, model)")
    .eq("profile_id", profile.id);

  if (!ownerships || ownerships.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-3xl text-graphite">Réservations</h1>
        <div className="bg-white border border-graphite/10 p-12 text-center">
          <p className="font-heading text-lg text-graphite/30">Aucun véhicule assigné</p>
          <p className="font-body text-xs text-graphite/40 mt-2">
            Contactez l&apos;équipe Nexari pour être assigné à un véhicule.
          </p>
        </div>
      </div>
    );
  }

  const vehicleId = ownerships[0].vehicle_id;
  const vehicle = ownerships[0].vehicles as unknown as { id: string; name: string; brand: string; model: string };
  const vehicleName = `${vehicle.brand} ${vehicle.model}`;

  // Get ALL ownerships for this vehicle (all co-owners)
  const { data: allOwnerships } = await supabase
    .from("vehicle_ownerships")
    .select("profile_id, color, profiles (first_name, last_name)")
    .eq("vehicle_id", vehicleId);

  const colorMap: Record<string, string> = {};
  const nameMap: Record<string, string> = {};
  allOwnerships?.forEach((o) => {
    colorMap[o.profile_id] = o.color;
    const p = o.profiles as unknown as { first_name: string; last_name: string };
    nameMap[o.profile_id] = `${p?.first_name ?? ""} ${p?.last_name ?? ""}`.trim();
  });

  // Get all reservations for this vehicle
  const { data: reservations } = await supabase
    .from("reservations")
    .select("*, profiles (first_name, last_name)")
    .eq("vehicle_id", vehicleId)
    .order("start_date");

  // Calculate days used this year
  const currentYear = new Date().getFullYear();
  let daysUsed = 0;
  reservations
    ?.filter(
      (r) =>
        r.profile_id === profile.id &&
        r.start_date.startsWith(String(currentYear)) &&
        ["pending", "confirmed", "completed"].includes(r.status)
    )
    .forEach((r) => {
      daysUsed += countDays(r.start_date, r.end_date);
    });

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl text-graphite">Réservations</h1>
      <ReservationCalendarClient
        vehicleId={vehicleId}
        vehicleName={vehicleName}
        profileId={profile.id}
        reservations={reservations ?? []}
        colorMap={colorMap}
        nameMap={nameMap}
        daysUsed={daysUsed}
      />
    </div>
  );
}
