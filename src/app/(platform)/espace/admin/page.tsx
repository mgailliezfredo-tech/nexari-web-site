import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { countDays } from "@/lib/reservations/rules";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/espace");

  // Get all vehicles
  const { data: vehicles } = await supabase
    .from("vehicles")
    .select("*")
    .order("brand");

  // Get all ownerships with profiles
  const { data: ownerships } = await supabase
    .from("vehicle_ownerships")
    .select("*, profiles (first_name, last_name, email), vehicles (name, brand, model)")
    .order("vehicle_id");

  // Get upcoming reservations
  const today = new Date().toISOString().split("T")[0];
  const { data: upcoming } = await supabase
    .from("reservations")
    .select("*, profiles (first_name, last_name), vehicles (brand, model)")
    .gte("end_date", today)
    .in("status", ["pending", "confirmed"])
    .order("start_date")
    .limit(20);

  // Get all profiles
  const { data: allProfiles } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-heading text-3xl text-graphite">Administration</h1>
        <p className="font-body text-sm text-graphite/50 mt-1">
          Vue d&apos;ensemble de la flotte, des copropriétaires et des réservations.
        </p>
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Véhicules" value={String(vehicles?.length ?? 0)} />
        <StatCard label="Copropriétaires" value={String(allProfiles?.filter(p => p.role === "copropriétaire").length ?? 0)} />
        <StatCard label="Admins" value={String(allProfiles?.filter(p => p.role === "admin").length ?? 0)} />
        <StatCard label="Réservations à venir" value={String(upcoming?.length ?? 0)} />
      </div>

      {/* Upcoming reservations */}
      <section>
        <h2 className="font-heading text-xl text-graphite mb-4">Réservations à venir</h2>
        {upcoming && upcoming.length > 0 ? (
          <div className="bg-white border border-graphite/10 divide-y divide-graphite/8">
            {upcoming.map((r) => {
              const v = r.vehicles as unknown as { brand: string; model: string };
              const p = r.profiles as unknown as { first_name: string; last_name: string };
              const days = countDays(r.start_date, r.end_date);
              const start = new Date(r.start_date);
              const end = new Date(r.end_date);

              return (
                <div key={r.id} className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-heading text-sm text-graphite">
                        {v?.brand} {v?.model}
                      </p>
                      <p className="font-body text-xs text-graphite/50">
                        {p?.first_name} {p?.last_name} · {days}j
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-body text-sm text-graphite">
                      {start.toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}
                      {" → "}
                      {end.toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}
                    </p>
                    <p className={`text-[10px] uppercase tracking-widest ${
                      r.status === "confirmed" ? "text-green-600" : "text-amber-600"
                    }`}>
                      {r.status === "confirmed" ? "Confirmé" : "En attente"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-graphite/10 p-8 text-center text-graphite/30">
            Aucune réservation à venir
          </div>
        )}
      </section>

      {/* Vehicles */}
      <section>
        <h2 className="font-heading text-xl text-graphite mb-4">Véhicules</h2>
        {vehicles && vehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vehicles.map((v) => {
              const vOwnerships = ownerships?.filter((o) => o.vehicle_id === v.id) ?? [];
              return (
                <div key={v.id} className="bg-white border border-graphite/10 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-heading text-base text-graphite">
                      {v.brand} {v.model}
                    </p>
                    <span className="text-[10px] uppercase tracking-widest text-graphite/40">
                      {v.year}
                    </span>
                  </div>
                  <p className="text-xs text-graphite/40 mb-3">
                    {v.license_plate || "Pas de plaque"} · {v.vin || "Pas de VIN"}
                  </p>
                  <div className="space-y-2">
                    {vOwnerships.map((o) => {
                      const p = o.profiles as unknown as { first_name: string; last_name: string; email: string };
                      return (
                        <div key={o.id} className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: o.color }}
                          />
                          <span className="text-sm text-graphite">
                            {p?.first_name} {p?.last_name}
                          </span>
                          <span className="text-xs text-graphite/30">
                            {Math.round(o.ownership_share * 100)}%
                          </span>
                        </div>
                      );
                    })}
                    {vOwnerships.length < 4 && (
                      <p className="text-xs text-graphite/30 italic">
                        {4 - vOwnerships.length} place{4 - vOwnerships.length > 1 ? "s" : ""} disponible{4 - vOwnerships.length > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-graphite/10 p-8 text-center text-graphite/30">
            Aucun véhicule enregistré
          </div>
        )}
      </section>

      {/* All members */}
      <section>
        <h2 className="font-heading text-xl text-graphite mb-4">Membres</h2>
        <div className="bg-white border border-graphite/10 divide-y divide-graphite/8">
          {allProfiles?.map((p) => (
            <div key={p.id} className="flex items-center justify-between px-5 py-3">
              <div>
                <p className="font-body text-sm text-graphite">
                  {p.first_name} {p.last_name}
                </p>
                <p className="font-body text-xs text-graphite/40">{p.email}</p>
              </div>
              <div className="flex items-center gap-3">
                {p.role === "admin" && (
                  <span className="text-[9px] uppercase tracking-widest bg-red text-white px-2 py-0.5">
                    Admin
                  </span>
                )}
                <div className="flex gap-1">
                  {p.id_card_url ? (
                    <span className="w-2 h-2 rounded-full bg-green-500" title="ID uploadé" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-graphite/20" title="ID manquant" />
                  )}
                  {p.driver_license_url ? (
                    <span className="w-2 h-2 rounded-full bg-green-500" title="Permis uploadé" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-graphite/20" title="Permis manquant" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-graphite/10 p-5">
      <p className="text-[10px] uppercase tracking-widest text-graphite/40 mb-1">{label}</p>
      <p className="font-heading text-2xl text-graphite">{value}</p>
    </div>
  );
}
