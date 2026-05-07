import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function ProfilPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .single();

  // Get co-owners
  const { data: ownerships } = await supabase
    .from("vehicle_ownerships")
    .select("vehicle_id, color, ownership_share")
    .eq("profile_id", profile?.id ?? "");

  let coOwners: Array<{ first_name: string; last_name: string; color: string }> = [];
  if (ownerships && ownerships.length > 0) {
    const vehicleId = ownerships[0].vehicle_id;
    const { data } = await supabase
      .from("vehicle_ownerships")
      .select("color, profiles (first_name, last_name)")
      .eq("vehicle_id", vehicleId)
      .neq("profile_id", profile?.id ?? "");

    coOwners = (data ?? []).map((o) => ({
      first_name: (o.profiles as unknown as { first_name: string })?.first_name ?? "",
      last_name: (o.profiles as unknown as { last_name: string })?.last_name ?? "",
      color: o.color,
    }));
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-graphite">Mon profil</h1>
        <p className="font-body text-sm text-graphite/50 mt-1">
          Vos informations personnelles et documents.
        </p>
      </div>

      {/* Personal info */}
      <div className="bg-white border border-graphite/10 p-6 md:p-8">
        <p className="font-body text-[10px] uppercase tracking-widest text-red mb-6">
          Informations personnelles
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoField label="Prénom" value={profile?.first_name} />
          <InfoField label="Nom" value={profile?.last_name} />
          <InfoField label="Email" value={profile?.email} />
          <InfoField label="Téléphone" value={profile?.phone} />
          <InfoField label="Adresse" value={profile?.address} />
          <InfoField label="Date de naissance" value={profile?.birth_date} />
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white border border-graphite/10 p-6 md:p-8">
        <p className="font-body text-[10px] uppercase tracking-widest text-red mb-6">
          Documents KYC
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <DocCard label="Carte d'identité" url={profile?.id_card_url} />
          <DocCard label="Permis de conduire" url={profile?.driver_license_url} />
          <DocCard label="Preuve de résidence" url={profile?.proof_address_url} />
        </div>
        <p className="font-body text-xs text-graphite/40 mt-4">
          Pour mettre à jour vos documents, contactez l&apos;équipe Nexari.
        </p>
      </div>

      {/* Co-owners */}
      {coOwners.length > 0 && (
        <div className="bg-white border border-graphite/10 p-6 md:p-8">
          <p className="font-body text-[10px] uppercase tracking-widest text-red mb-6">
            Vos copropriétaires
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {coOwners.map((co) => (
              <div key={`${co.first_name}-${co.last_name}`} className="flex items-center gap-3 p-4 border border-graphite/8">
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: co.color }}
                />
                <p className="font-body text-sm text-graphite">
                  {co.first_name} {co.last_name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoField({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="font-body text-[10px] uppercase tracking-widest text-graphite/40 mb-1">
        {label}
      </p>
      <p className="font-body text-sm text-graphite">
        {value || <span className="text-graphite/30 italic">Non renseigné</span>}
      </p>
    </div>
  );
}

function DocCard({ label, url }: { label: string; url?: string | null }) {
  return (
    <div className="border border-graphite/8 p-4">
      <p className="font-body text-xs text-graphite/50 mb-2">{label}</p>
      {url ? (
        <span className="inline-flex items-center gap-1 text-xs text-green-700">
          <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
          Uploadé
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 text-xs text-graphite/30">
          <span className="w-1.5 h-1.5 rounded-full bg-graphite/20" />
          En attente
        </span>
      )}
    </div>
  );
}
