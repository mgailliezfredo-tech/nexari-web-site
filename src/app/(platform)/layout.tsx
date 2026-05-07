import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LogoutButton } from "./logout-button";
import { SidebarNav } from "./sidebar-nav";

export default async function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profiles } = await supabase
    .from("profiles")
    .select("first_name, last_name, role")
    .eq("user_id", user.id);

  const profile = profiles?.[0];

  // Get vehicle info
  const { data: ownerships } = await supabase
    .from("vehicle_ownerships")
    .select("vehicle_id, color")
    .eq("profile_id", (await supabase.from("profiles").select("id").eq("user_id", user.id)).data?.[0]?.id ?? "");

  let vehicleInfo: { brand: string; model: string; photo_url: string | null } | null = null;
  if (ownerships && ownerships.length > 0) {
    const { data } = await supabase
      .from("vehicles")
      .select("brand, model, photo_url")
      .eq("id", ownerships[0].vehicle_id)
      .single();
    vehicleInfo = data;
  }

  const isAdmin = profile?.role === "admin";

  return (
    <div className="min-h-screen bg-gray-near flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-graphite/10 fixed inset-y-0 left-0 z-40">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-graphite/10">
          <Link href="/">
            <span className="font-logo font-thin text-lg tracking-[0.35em] text-graphite">
              NEXARI
            </span>
          </Link>
        </div>

        {/* Vehicle card */}
        {vehicleInfo && (
          <div className="px-4 pt-5 pb-3">
            <div className="bg-gray-near border border-graphite/8 p-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-white mb-3">
                {vehicleInfo.photo_url ? (
                  <Image
                    src={vehicleInfo.photo_url}
                    alt={`${vehicleInfo.brand} ${vehicleInfo.model}`}
                    fill
                    className="object-contain"
                    sizes="200px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[10px] uppercase tracking-widest text-graphite/30">
                      {vehicleInfo.brand}
                    </span>
                  </div>
                )}
              </div>
              <p className="font-heading text-sm text-graphite">
                {vehicleInfo.brand} {vehicleInfo.model}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: ownerships?.[0]?.color ?? "#717171" }}
                />
                <span className="text-[10px] text-graphite/40">Votre couleur</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <SidebarNav isAdmin={isAdmin} />

        {/* User info + logout */}
        <div className="mt-auto border-t border-graphite/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-red/10 flex items-center justify-center">
              <span className="text-xs text-red font-medium">
                {profile?.first_name?.[0]}{profile?.last_name?.[0]}
              </span>
            </div>
            <div>
              <p className="font-body text-sm text-graphite leading-tight">
                {profile?.first_name} {profile?.last_name}
              </p>
              {isAdmin && (
                <span className="text-[9px] uppercase tracking-widest text-red">Admin</span>
              )}
            </div>
          </div>
          <LogoutButton />
        </div>
      </aside>

      {/* Mobile header */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 bg-white border-b border-graphite/10 h-14 flex items-center justify-between px-4">
        <Link href="/">
          <span className="font-logo font-thin text-base tracking-[0.35em] text-graphite">NEXARI</span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-xs text-graphite/50">{profile?.first_name}</span>
          <LogoutButton />
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-graphite/10 flex items-center justify-around h-14">
        <Link href="/espace" className="flex flex-col items-center gap-0.5 text-graphite/50 hover:text-red">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
          <span className="text-[9px]">Accueil</span>
        </Link>
        <Link href="/espace/reservations" className="flex flex-col items-center gap-0.5 text-graphite/50 hover:text-red">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
          <span className="text-[9px]">Réserver</span>
        </Link>
        <Link href="/espace/profil" className="flex flex-col items-center gap-0.5 text-graphite/50 hover:text-red">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
          <span className="text-[9px]">Profil</span>
        </Link>
        {isAdmin && (
          <Link href="/espace/admin" className="flex flex-col items-center gap-0.5 text-red hover:text-red/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            <span className="text-[9px]">Admin</span>
          </Link>
        )}
      </nav>

      {/* Main content */}
      <main className="flex-1 md:ml-64 pt-14 md:pt-0 pb-16 md:pb-0">
        <div className="max-w-6xl mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
