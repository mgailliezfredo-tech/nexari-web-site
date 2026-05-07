"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { first_name: firstName, last_name: lastName } },
    });

    if (error) {
      setError(error.message);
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
        <h1 className="font-heading text-xl text-graphite mb-1">Créer un compte</h1>
        <p className="font-body text-sm text-graphite/50 mb-6">
          Rejoignez la copropriété Nexari.
        </p>

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className="block font-body text-[10px] uppercase tracking-widest text-graphite/50 mb-2">
                Prénom
              </label>
              <input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="w-full border border-graphite/15 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-red transition-colors"
                placeholder="Marc"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block font-body text-[10px] uppercase tracking-widest text-graphite/50 mb-2">
                Nom
              </label>
              <input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className="w-full border border-graphite/15 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-red transition-colors"
                placeholder="Gailliez"
              />
            </div>
          </div>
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
              minLength={6}
              className="w-full border border-graphite/15 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-red transition-colors"
              placeholder="Min. 6 caractères"
            />
          </div>

          {error && <p className="text-sm text-red">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red text-white py-3 font-body text-xs uppercase tracking-widest hover:bg-red/90 transition-colors disabled:opacity-50"
          >
            {loading ? "Création…" : "Créer mon compte"}
          </button>
        </form>

        <p className="text-center text-sm text-graphite/50 mt-6">
          Déjà un compte ?{" "}
          <Link href="/login" className="text-red hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </>
  );
}
