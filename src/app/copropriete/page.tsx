import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Copropriété de voitures de luxe à Bruxelles | Nexari",
  description:
    "Acheter une voiture de luxe à plusieurs à Bruxelles. Copropriété automobile Nexari : devenez propriétaire légal d'une supercar en Belgique. Club privé, assurance omnium, conciergerie premium.",
  path: "/copropriete",
});

const INCLUDED = [
  "Assurance omnium tous risques",
  "Entretien concessionnaire agréé",
  "Stockage sécurisé 24/7",
  "Nettoyage professionnel",
  "Taxe de circulation",
  "Conciergerie 7j/7",
  "Nexari Club (track days, dîners, réseau)",
  "Plateforme de réservation",
];

export default function CoproprietePage() {
  return (
    <main className="min-h-screen bg-white text-graphite">
      {/* HERO */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
            La copropriété Nexari
          </span>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl leading-[1.2] mt-4">
            Quatre propriétaires. Un véhicule. Zéro compromis.
          </h1>
          <p className="font-body text-base md:text-lg text-graphite/70 leading-relaxed max-w-2xl mx-auto">
            Vous achetez 25 % d&apos;une supercar via une société dédiée.
            Votre nom figure dans l&apos;acte de propriété. Tous les coûts
            sont divisés par quatre. Nexari gère tout le reste.
          </p>
        </div>
      </section>

      {/* 3 STEPS */}
      <section className="section-padding bg-gray-near">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Découvrir",
                text: "Un échange confidentiel pour comprendre vos envies et présenter le modèle Nexari.",
              },
              {
                num: "02",
                title: "Rejoindre",
                text: "KYC, choix du véhicule, signature électronique via itsme®. Accompagnement juridique inclus.",
              },
              {
                num: "03",
                title: "Conduire",
                text: "Réservez en un clic. Véhicule lavé, plein fait, prêt à partir. Tout est inclus.",
              },
            ].map((step) => (
              <div key={step.num}>
                <span className="font-heading text-6xl text-red/10">{step.num}</span>
                <h3 className="font-heading text-xl mt-2 mb-3">{step.title}</h3>
                <p className="font-body text-sm text-graphite/60 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE BREAK */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/sections/copro-road.jpg"
            alt="Porsche sur route de montagne, copropriété automobile"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/sections/copro-meet.jpg"
            alt="Rassemblement de supercars, club automobile privé"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* COMPARISON */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Comparaison
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.25]">
              Seul vs. Nexari.
            </h2>
          </div>

          <div className="grid grid-cols-3 text-[9px] uppercase tracking-widest text-graphite/40 border-b border-graphite/10 pb-3">
            <div />
            <div className="text-center">Seul</div>
            <div className="text-center text-red">Nexari (25 %)</div>
          </div>

          {[
            { label: "Ticket d'entrée", solo: "216 000 €", nexari: "65 014 €" },
            { label: "Coût annuel", solo: "~15 000 €", nexari: "~3 650 €" },
            { label: "Jours d'usage", solo: "20-30 j", nexari: "82+ j" },
            { label: "Coût / jour", solo: "~750 €", nexari: "~93 €" },
            { label: "Logistique", solo: "Vous", nexari: "Nexari" },
            { label: "Propriété légale", solo: "Oui", nexari: "Oui" },
          ].map((row) => (
            <div key={row.label} className="grid grid-cols-3 py-4 border-b border-graphite/8">
              <p className="font-body text-sm text-graphite/70">{row.label}</p>
              <p className="font-body text-sm text-graphite/40 text-center">{row.solo}</p>
              <p className="font-heading text-sm text-red text-center">{row.nexari}</p>
            </div>
          ))}

          <p className="text-[11px] text-graphite/40 mt-4 text-center">
            Exemple : Porsche 911 Targa 4S à 216 000 €, sur 4 ans.
          </p>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="section-padding bg-graphite text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
                Tout inclus
              </span>
              <h2 className="font-heading text-3xl md:text-4xl mt-3 leading-snug">
                Un prélèvement. Zéro surprise.
              </h2>
              <p className="font-body text-sm text-white/50 leading-relaxed">
                L&apos;offre tout inclus couvre l&apos;intégralité des charges
                en un seul montant mensuel. Seul le carburant reste à votre
                charge.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                {INCLUDED.map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-start gap-4 p-5 border-b border-white/8 ${
                      i % 2 === 0 ? "sm:border-r sm:border-white/8" : ""
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red mt-1.5 flex-shrink-0" />
                    <p className="font-body text-sm text-white/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-heading text-3xl md:text-5xl mb-4">
            Prêt à inverser l&apos;équation ?
          </h2>
          <p className="font-body text-sm text-graphite/50 max-w-md mx-auto mb-8">
            Un échange d&apos;une heure suffit. Nous répondons sous 48 heures.
          </p>
          <a
            href="https://calendly.com/marc_g/new-meeting" target="_blank" rel="noopener noreferrer"
            className="inline-block bg-red text-white px-10 py-4 font-body text-[10px] uppercase tracking-widest hover:bg-red/90 transition-colors"
          >
            Devenir copropriétaire
          </a>
        </div>
      </section>
    </main>
  );
}
