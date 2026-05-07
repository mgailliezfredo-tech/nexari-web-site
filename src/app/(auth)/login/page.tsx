"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Email ou mot de passe incorrect.");
      setLoading(false);
      return;
    }

    router.push("/espace");
    router.refresh();
  }

  return (
    <>
      <div className="text-center mb-10">
        <p className="font-logo font-thin text-2xl tracking-[0.35em] text-graphite">NEXARI</p>
        <p className="font-body text-sm text-graphite/50 mt-2">Espace copropriétaire</p>
      </div>

      <div className="border border-graphite/10 bg-white p-8">
        <h1 className="font-heading text-xl text-graphite mb-1">Connexion</h1>
        <p className="font-body text-sm text-graphite/50 mb-6">
          Accédez à votre espace personnel.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block font-body text-[10px] uppercase tracking-widest text-graphite/50 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-graphite/15 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-red transition-colors"
              placeholder="marc@nexari.be"
            />
          </div>
          <div>
            <label htmlFor="password" className="block font-body text-[10px] uppercase tracking-widest text-graphite/50 mb-2">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-graphite/15 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-red transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-sm text-red">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red text-white py-3 font-body text-xs uppercase tracking-widest hover:bg-red/90 transition-colors disabled:opacity-50"
          >
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="text-center text-sm text-graphite/50 mt-6">
          Pas encore de compte ?{" "}
          <Link href="/signup" className="text-red hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </>
  );
}
