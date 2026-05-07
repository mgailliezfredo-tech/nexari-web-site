import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nexari Circuit — Copropriété de voitures de circuit à Bruxelles | Nexari",
  description:
    "Copropriété de GT homologuées piste en Belgique. GT3 RS, GT4 RS. Accès circuit Spa dès 350 €/sortie. 10× moins cher que la location. Club automobile privé Bruxelles.",
  path: "/circuit",
});

const CIRCUIT_VEHICLES = [
  {
    name: "718 Cayman GT4 RS",
    brand: "Porsche",
    hp: "500 ch",
    price: "55 911 €",
    monthly: "600 €/mois",
    image: "/vehicles/porsche-718-gt4-rs.jpg",
    slug: "porsche-718-cayman-gt4-rs",
    note: "Entrée de gamme circuit. Dernier Cayman thermique.",
  },
  {
    name: "911 GT3 RS",
    brand: "Porsche",
    hp: "525 ch",
    price: "80 348 €",
    monthly: "650 €/mois",
    image: "/vehicles/porsche-911-gt3-rs.jpg",
    slug: "porsche-911-gt3-rs",
    note: "Track day avancé. Temps au tour. Spa.",
  },
];

const CIRCUITS = [
  { name: "Spa-Francorchamps", location: "Stavelot (Liège)", distance: "~2h00", type: "Track day · Porsche Experience", star: true },
  { name: "Circuit Zolder", location: "Heusden-Zolder", distance: "~45 min", type: "Track day · RACB · journées privées", star: true },
  { name: "Circuit Mettet", location: "Mettet (Namur)", distance: "~1h00", type: "Track day ouvert · ASAF", star: false },
  { name: "Nürburgring", location: "Nürburg (Allemagne)", distance: "~2h30", type: "Touristenfahrten · RPM Days", star: false },
];

export default function CircuitPage() {
  return (
    <main className="min-h-screen bg-white text-graphite">
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <Image
          src="/vehicles/porsche-911-gt3-rs.jpg"
          alt="Porsche GT3 RS en action sur circuit"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/40 to-graphite/20" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pb-12 md:pb-20 pt-32">
          <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
            Nexari Circuit
          </span>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white leading-[1.2] mt-3">
            Copropriétaire.<br />Pas passager.
          </h1>
          <p className="font-body text-base md:text-lg text-white/80 mt-4 max-w-xl">
            Accès circuit Spa dès 350 € la sortie. 10× moins cher que la location ponctuelle.
          </p>
        </div>
      </section>

      {/* COMPARATEUR — L'argument choc */}
      <section className="section-padding bg-graphite text-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Le calcul
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.2]">
              Location vs. copropriété.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-white/10 p-8 text-center">
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Location ponctuelle GT3 RS</p>
              <p className="font-heading text-5xl md:text-6xl text-white/30">3 000–5 000</p>
              <p className="text-sm text-white/40 mt-2">€ par journée circuit</p>
            </div>
            <div className="border border-red/40 bg-red/5 p-8 text-center">
              <p className="text-[10px] uppercase tracking-widest text-red mb-4">Nexari Circuit</p>
              <p className="font-heading text-5xl md:text-6xl text-white">350–500</p>
              <p className="text-sm text-white/60 mt-2">€ par sortie · tout compris</p>
              <p className="text-xs text-red mt-3 font-medium">10× moins cher</p>
            </div>
          </div>
        </div>
      </section>

      {/* VÉHICULES CIRCUIT */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Les véhicules
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.2]">
              Homologuées route. Conçues pour la piste.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CIRCUIT_VEHICLES.map((v) => (
              <Link
                key={v.slug}
                href={`/flotte/${v.slug}`}
                className="group border border-graphite/10 overflow-hidden hover:border-red/30 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={v.image}
                    alt={`${v.brand} ${v.name}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <p className="font-body text-[10px] uppercase tracking-widest text-graphite/40">{v.brand}</p>
                  <h3 className="font-heading text-2xl text-graphite mt-1 group-hover:text-red transition-colors">{v.name}</h3>
                  <p className="font-body text-xs text-graphite/50 mt-2">{v.note}</p>
                  <div className="flex items-center gap-6 mt-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-graphite/40">Puissance</p>
                      <p className="font-heading text-base">{v.hp}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-graphite/40">Entrée/copro</p>
                      <p className="font-heading text-base text-red">{v.price}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-graphite/40">Mensuel</p>
                      <p className="font-heading text-base">{v.monthly}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE BREAK - track + garage */}
      <div className="relative w-full aspect-[21/9] overflow-hidden">
        <Image
          src="/sections/securite-garage-hd.jpg"
          alt="Porsche GT3 dans un garage sécurisé"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* COMMENT ÇA MARCHE */}
      <section className="section-padding bg-gray-near">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Le parcours
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.2]">
              4 étapes vers la piste.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Choisir", text: "Sélectionnez votre GT homologuée piste parmi la collection Nexari Circuit." },
              { num: "02", title: "Devenir copropriétaire", text: "Signature de la société simple. Vous êtes propriétaire légal du véhicule." },
              { num: "03", title: "Réserver", text: "Planifiez vos journées circuit via la plateforme Nexari. 2 à 4 sorties par an." },
              { num: "04", title: "Rouler", text: "Nexari gère tout. Plateau, préparation, bilan post-circuit. Vous conduisez." },
            ].map((step) => (
              <div key={step.num}>
                <span className="font-heading text-4xl text-red">{step.num}</span>
                <h3 className="font-heading text-lg mt-2 mb-2">{step.title}</h3>
                <p className="font-body text-sm text-graphite/60 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE BREAK - event */}
      <div className="relative w-full aspect-[21/9] overflow-hidden">
        <Image
          src="/sections/circuit-coast.jpg"
          alt="Supercars sur la côte méditerranéenne"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* CIRCUITS PARTENAIRES */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Les circuits
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.2]">
              Vos pistes. Notre logistique.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CIRCUITS.map((c) => (
              <div key={c.name} className="border border-graphite/10 p-6 flex items-start gap-4">
                {c.star && <span className="text-red text-lg mt-0.5">★</span>}
                <div>
                  <h3 className="font-heading text-base">{c.name}</h3>
                  <p className="font-body text-xs text-graphite/50 mt-1">
                    {c.location} · {c.distance} de Bruxelles
                  </p>
                  <p className="font-body text-xs text-graphite/40 mt-1">{c.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARIFICATION */}
      <section className="section-padding bg-graphite text-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Tarification
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.2]">
              Forfait sortie circuit.
            </h2>
            <p className="font-body text-sm text-white/50 mt-4 max-w-lg mx-auto">
              Abonnement route standard + forfait par sortie. Transparence totale.
            </p>
          </div>

          <div className="border border-white/10">
            <div className="grid grid-cols-2 text-[9px] uppercase tracking-widest text-white/40 border-b border-white/10">
              <div className="p-4">Inclus dans le forfait</div>
              <div className="p-4">Coût estimé/sortie</div>
            </div>
            {[
              { item: "Extension assurance circuit (1 jour)", cost: "125–250 €" },
              { item: "Transport plateau AR (circuit belge)", cost: "75–125 €" },
              { item: "Bilan technique pré/post circuit", cost: "50–100 €" },
              { item: "Provision consommables (pneus/freins)", cost: "100–150 €" },
            ].map((row) => (
              <div key={row.item} className="grid grid-cols-2 border-b border-white/8">
                <div className="p-4 text-sm text-white/70">{row.item}</div>
                <div className="p-4 text-sm text-white/50">{row.cost}</div>
              </div>
            ))}
            <div className="grid grid-cols-2 bg-red/10 border-t border-red/30">
              <div className="p-4 font-heading text-base text-white">Total forfait sortie</div>
              <div className="p-4 font-heading text-base text-red">350–500 € / jour</div>
            </div>
          </div>

          <p className="text-xs text-white/30 mt-4 italic text-center">
            Maximum 2 à 4 sorties circuit par an et par copropriétaire.
          </p>
        </div>
      </section>

      {/* FAQ CIRCUIT */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              FAQ
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.2]">
              Questions fréquentes.
            </h2>
          </div>

          <div className="space-y-0">
            {[
              { q: "Puis-je conduire si je n'ai jamais fait de circuit ?", a: "Oui. Une formation d'initiation piste (RACB ou ASA) est obligatoire avant votre première sortie. Elle est organisée par Nexari et incluse dans votre parcours d'intégration." },
              { q: "Que se passe-t-il si je touche la voiture sur piste ?", a: "L'extension assurance circuit couvre les dommages survenus en piste. La franchise (5 000 à 15 000 € selon le contrat) est à la charge du copropriétaire responsable." },
              { q: "Combien de sorties circuit par an ?", a: "2 à 4 journées par copropriétaire et par an. Ce plafond protège la durée de vie du véhicule et l'équité entre copropriétaires." },
              { q: "L'assurance couvre-t-elle le circuit ?", a: "Oui, via une extension omnium circuit spécifique souscrite auprès de courtiers spécialisés (CAMIRE, Mortelmans). Cette extension est obligatoire et incluse dans le forfait sortie." },
              { q: "Puis-je aussi utiliser le véhicule sur route ?", a: "Oui. Les GT3 RS et GT4 RS sont homologuées route. Vous pouvez les utiliser en copropriété route classique en dehors de vos journées circuit." },
            ].map((item, i) => (
              <details key={i} className="border-t border-graphite/10 group">
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="font-body text-sm text-graphite group-hover:text-red transition-colors">{item.q}</span>
                  <span className="flex-shrink-0 w-4 h-4 relative transition-transform duration-300 group-open:rotate-45">
                    <span className="absolute top-1/2 left-0 right-0 h-px bg-graphite/40 -translate-y-1/2" />
                    <span className="absolute left-1/2 top-0 bottom-0 w-px bg-graphite/40 -translate-x-1/2" />
                  </span>
                </summary>
                <p className="font-body text-sm text-graphite/60 leading-relaxed pb-5 pr-8">{item.a}</p>
              </details>
            ))}
            <div className="border-t border-graphite/10" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-graphite text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-heading text-3xl md:text-5xl mb-4">
            Prêt à rejoindre le cercle ?
          </h2>
          <p className="font-body text-sm text-white/50 max-w-md mx-auto mb-8">
            Un échange d&apos;une heure suffit pour découvrir si Nexari Circuit vous correspond.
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
