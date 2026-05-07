import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { QUOTA_DAYS_PER_YEAR, countDays } from "@/lib/reservations/rules";

export default async function EspacePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Get profile
  const { data: profiles, error: profileError } = await supabase
    .from("profiles")
    .select("id, first_name, role")
    .eq("user_id", user.id);

  console.log("DEBUG user_id:", user.id);
  console.log("DEBUG profiles:", profiles, "error:", profileError);

  const profile = profiles?.[0];
  if (!profile) {
    return (
      <div className="p-8">
        <p className="text-graphite/50">Profil en cours de création. Rechargez la page.</p>
        <p className="text-xs text-graphite/30 mt-2">Debug: user_id={user.id} | error={profileError?.message || "none"} | rows={profiles?.length ?? 0}</p>
      </div>
    );
  }

  // Get ownerships
  const { data: ownerships } = await supabase
    .from("vehicle_ownerships")
    .select("vehicle_id, color, ownership_share")
    .eq("profile_id", profile.id);

  // Get vehicle info if ownership exists
  let vehicleName: string | null = null;
  if (ownerships && ownerships.length > 0) {
    const { data: vehicleData } = await supabase
      .from("vehicles")
      .select("brand, model")
      .eq("id", ownerships[0].vehicle_id)
      .single();
    if (vehicleData) {
      vehicleName = `${vehicleData.brand} ${vehicleData.model}`;
    }
  }

  // Get reservations this year
  const currentYear = new Date().getFullYear();
  const { data: reservations } = await supabase
    .from("reservations")
    .select("start_date, end_date, status")
    .eq("profile_id", profile.id)
    .gte("start_date", `${currentYear}-01-01`)
    .lte("start_date", `${currentYear}-12-31`)
    .in("status", ["confirmed", "completed"]);

  let daysUsed = 0;
  reservations?.forEach((r) => {
    daysUsed += countDays(r.start_date, r.end_date);
  });

  const daysRemaining = Math.max(0, QUOTA_DAYS_PER_YEAR - daysUsed);
  const usagePercent = Math.round((daysUsed / QUOTA_DAYS_PER_YEAR) * 100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-graphite">
          Bonjour{profile.first_name ? `, ${profile.first_name}` : ""}.
        </h1>
        <p className="font-body text-sm text-graphite/50 mt-1">
          Votre tableau de bord copropriétaire Nexari.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-graphite/10 p-6">
          <p className="font-body text-[10px] uppercase tracking-widest text-graphite/40 mb-3">
            Véhicule
          </p>
          {vehicleName ? (
            <p className="font-heading text-lg text-graphite">{vehicleName}</p>
          ) : (
            <p className="font-heading text-lg text-graphite/30 italic">Aucun assigné</p>
          )}
        </div>

        <div className="bg-white border border-graphite/10 p-6">
          <p className="font-body text-[10px] uppercase tracking-widest text-graphite/40 mb-3">
            Jours utilisés · {currentYear}
          </p>
          <div className="flex items-end gap-2">
            <p className="font-heading text-3xl text-graphite">{daysUsed}</p>
            <p className="font-body text-sm text-graphite/40 mb-1">/ {QUOTA_DAYS_PER_YEAR}</p>
          </div>
          <div className="mt-3 h-2 bg-graphite/10 rounded-full overflow-hidden">
            <div className="h-full bg-red rounded-full transition-all" style={{ width: `${usagePercent}%` }} />
          </div>
          <p className="font-body text-xs text-graphite/40 mt-2">{daysRemaining} jours restants</p>
        </div>

        <div className="bg-white border border-graphite/10 p-6">
          <p className="font-body text-[10px] uppercase tracking-widest text-graphite/40 mb-3">Statut</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-600" />
            <p className="font-heading text-lg text-graphite">Actif</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <a href="/espace/reservations" className="bg-white border border-graphite/10 p-6 hover:border-red/30 transition-colors group">
          <p className="font-body text-[10px] uppercase tracking-widest text-red mb-2">Réservations</p>
          <p className="font-heading text-lg text-graphite group-hover:text-red transition-colors">
            Réserver votre véhicule →
          </p>
          <p className="font-body text-xs text-graphite/40 mt-1">Calendrier partagé · 30 jours à l&apos;avance</p>
        </a>
        <a href="/espace/profil" className="bg-white border border-graphite/10 p-6 hover:border-red/30 transition-colors group">
          <p className="font-body text-[10px] uppercase tracking-widest text-red mb-2">Mon profil</p>
          <p className="font-heading text-lg text-graphite group-hover:text-red transition-colors">
            Mes informations &amp; documents →
          </p>
          <p className="font-body text-xs text-graphite/40 mt-1">Carte d&apos;identité · permis · coordonnées</p>
        </a>
      </div>
    </div>
  );
}
