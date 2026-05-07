"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="font-body text-xs uppercase tracking-widest text-graphite/40 border border-graphite/15 px-4 py-1.5 hover:text-red hover:border-red transition-colors"
    >
      Déconnexion
    </button>
  );
}
