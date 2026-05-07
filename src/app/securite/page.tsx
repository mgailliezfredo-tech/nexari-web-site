import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Shield, FileCheck, Car, Users, Scale, Eye } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Confiance & sérénité — Club automobile privé Bruxelles | Nexari",
  description:
    "Processus KYC strict pour notre club automobile privé à Bruxelles. Vérification d'identité, permis, assurance omnium. Copropriété de voitures de luxe en toute sérénité en Belgique.",
  path: "/securite",
});

const KYC_STEPS = [
  {
    num: "01",
    title: "Candidature",
    description:
      "Vous remplissez un formulaire de candidature avec vos informations personnelles. Notre équipe vous recontacte sous 48 heures pour un premier échange confidentiel.",
  },
  {
    num: "02",
    title: "Vérification d'identité",
    description:
      "Copie recto-verso de votre carte d'identité ou passeport valide. Preuve de résidence de moins de 3 mois (facture d'énergie, certificat de domicile).",
  },
  {
    num: "03",
    title: "Permis & historique de conduite",
    description:
      "Copie recto-verso de votre permis B valide. Extrait de casier de conduite récent (< 3 mois) via mon.permis.be. Aucune suspension dans les 36 derniers mois.",
  },
  {
    num: "04",
    title: "Validation financière",
    description:
      "Dépôt de caution de 3 000 € sur un compte séquestré dédié au véhicule. Cette garantie couvre les franchises et éventuels frais non assurés.",
  },
  {
    num: "05",
    title: "Entretien personnel",
    description:
      "Rencontre avec l'équipe Nexari pour valider l'alignement sur les valeurs du club. Nous formons des cercles de quatre personnes qui partagent la même vision.",
  },
  {
    num: "06",
    title: "Approbation & signature",
    description:
      "Validation finale par Nexari et approbation par l'assureur. Signature électronique qualifiée via itsme®. Valeur juridique équivalente à la signature manuscrite.",
  },
];

const AGE_REQUIREMENTS = [
  {
    category: "Sportive Standard",
    examples: "Porsche 911 Targa 4S",
    age: "28 ans",
    experience: "6 ans",
  },
  {
    category: "Sportive Élevée",
    examples: "Porsche 911 Turbo S",
    age: "30 ans",
    experience: "8 ans",
  },
  {
    category: "Supercar",
    examples: "Ferrari, Aston Martin",
    age: "32 ans",
    experience: "8 ans",
  },
  {
    category: "Hypercar",
    examples: "Lamborghini Revuelto",
    age: "35 ans",
    experience: "10 ans",
  },
];

const GUARANTEES = [
  {
    icon: Shield,
    title: "Assurance omnium tous risques",
    text: "Chaque véhicule est couvert par une assurance complète : RC auto, dommages matériels, vol, incendie, bris de glace, catastrophes naturelles. Valeur agréée.",
  },
  {
    icon: FileCheck,
    title: "Contrat cadre béton",
    text: "Convention de copropriété signée devant notaire ou via itsme®. Structure juridique en Société Simple. Transparence fiscale et protection de chaque partie.",
  },
  {
    icon: Car,
    title: "Véhicule tracé 24/7",
    text: "GPS INCERT certifié sur chaque véhicule. Position, vitesse, comportement de conduite enregistrés. Stockage sécurisé sous alarme et caméras.",
  },
  {
    icon: Users,
    title: "Cercle fermé & vérifié",
    text: "Maximum 4 copropriétaires par véhicule. Chaque membre passe le même processus KYC strict. Nexari se réserve le droit de refuser toute candidature.",
  },
  {
    icon: Scale,
    title: "Médiation & recours",
    text: "En cas de différend, médiation obligatoire de 30 jours via CEPANI (Bruxelles) avant toute action judiciaire. Droit belge applicable.",
  },
  {
    icon: Eye,
    title: "Transparence totale",
    text: "Rapport financier mensuel, bilan trimestriel complet, accès aux relevés du compte dédié. Aucun frais caché, chaque euro est justifié.",
  },
];

export default function SecuritePage() {
  return (
    <main className="min-h-screen bg-white text-graphite">
      {/* HERO */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
            Confiance & sérénité
          </span>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl leading-[1.2] mt-4 max-w-3xl">
            La confiance n&apos;est pas un mot — c&apos;est une clé.
          </h1>
          <p className="font-body text-base md:text-lg text-graphite/70 leading-relaxed max-w-2xl">
            Partager un véhicule d&apos;exception exige une confiance absolue
            entre copropriétaires. Chaque membre Nexari passe un processus de
            vérification rigoureux avant de recevoir les clés.
          </p>
        </div>
      </section>

      {/* HERO IMAGE */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <Image
            src="/sections/securite-flotte.jpg"
            alt="Flotte Nexari en studio"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* KYC PROCESS */}
      <section className="section-padding bg-gray-near">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Processus d&apos;admission
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.25]">
              6 étapes. Zéro compromis.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {KYC_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white p-8 border border-graphite/8 hover:border-red/30 transition-colors duration-300 group"
              >
                <span className="font-heading text-4xl text-red/20 group-hover:text-red/40 transition-colors duration-300">
                  {step.num}
                </span>
                <h3 className="font-heading text-lg mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-graphite/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGE & EXPERIENCE MATRIX */}
      <section className="section-padding bg-graphite text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-4">
              <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
                Critères d&apos;éligibilité
              </span>
              <h2 className="font-heading text-3xl md:text-4xl mt-3 leading-snug">
                Âge & expérience requis.
              </h2>
              <p className="font-body text-sm text-white/50 leading-relaxed">
                Plus le véhicule est puissant, plus les exigences sont élevées.
                Ces seuils sont imposés par nos assureurs et garantissent la
                sécurité de tous.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border border-white/10">
                {/* Header */}
                <div className="grid grid-cols-4 gap-px bg-white/10 text-[10px] uppercase tracking-widest text-white/40">
                  <div className="bg-graphite p-4">Catégorie</div>
                  <div className="bg-graphite p-4">Véhicules</div>
                  <div className="bg-graphite p-4">Âge min.</div>
                  <div className="bg-graphite p-4">Expérience</div>
                </div>
                {/* Rows */}
                {AGE_REQUIREMENTS.map((row) => (
                  <div
                    key={row.category}
                    className="grid grid-cols-4 gap-px bg-white/10 border-t border-white/10"
                  >
                    <div className="bg-graphite p-4">
                      <p className="font-heading text-sm">{row.category}</p>
                    </div>
                    <div className="bg-graphite p-4">
                      <p className="text-sm text-white/60">{row.examples}</p>
                    </div>
                    <div className="bg-graphite p-4">
                      <p className="font-heading text-base text-red">
                        {row.age}
                      </p>
                    </div>
                    <div className="bg-graphite p-4">
                      <p className="font-heading text-base">{row.experience}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO IMAGE BREAK */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/sections/securite-garage-hd.jpg"
              alt="Porsche GT3 dans un garage sécurisé"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/sections/copro-meet.jpg"
              alt="Rassemblement supercars, club privé Bruxelles"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* DOCUMENTS REQUIS */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Documents requis
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.25]">
              Votre dossier KYC.
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-0">
              {[
                "Carte d'identité ou passeport (recto-verso)",
                "Permis de conduire catégorie B valide (recto-verso)",
                "Extrait de casier de conduite récent (< 3 mois)",
                "Preuve de résidence de moins de 3 mois",
                "Justificatif de solvabilité financière",
                "Formulaire d'informations personnelles (signé)",
              ].map((doc, i) => (
                <div
                  key={doc}
                  className="flex items-start gap-5 py-5 border-b border-graphite/8"
                >
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-red/30 text-[11px] text-red font-medium">
                    {i + 1}
                  </span>
                  <p className="font-body text-sm md:text-base text-graphite/80 pt-1">
                    {doc}
                  </p>
                </div>
              ))}
            </div>
            <p className="font-body text-xs text-graphite/40 mt-6">
              Nexari se réserve le droit de demander tout document complémentaire
              requis par l&apos;assureur. Tout changement de situation (adresse,
              permis, statut juridique) doit être signalé sous 15 jours.
            </p>
          </div>
        </div>
      </section>

      {/* GUARANTEES */}
      <section className="section-padding bg-gray-near">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
              Vos garanties
            </span>
            <h2 className="font-heading text-3xl md:text-5xl mt-3 leading-[1.25]">
              Ce qui vous protège.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUARANTEES.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.title}
                  className="bg-white p-8 border border-graphite/8"
                >
                  <Icon
                    className="w-6 h-6 text-red mb-5"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-heading text-base mb-3">{g.title}</h3>
                  <p className="font-body text-sm text-graphite/60 leading-relaxed">
                    {g.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONDUCT & EXCLUSION */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
                Règles du cercle
              </span>
              <h2 className="font-heading text-3xl md:text-4xl mt-3 leading-snug">
                Un code de conduite strict.
              </h2>
              <p className="font-body text-sm text-graphite/60 leading-relaxed mb-8">
                Chaque copropriétaire s&apos;engage sur un code de conduite
                précis. Le non-respect entraîne des sanctions progressives
                pouvant aller jusqu&apos;à l&apos;exclusion.
              </p>
              <div className="space-y-4">
                {[
                  "Conduite sobre, tolérance zéro alcool et substances",
                  "Aucun passager non autorisé au volant",
                  "Respect des limitations et du code de la route",
                  "Véhicule rendu propre et en état",
                  "Déclaration de sinistre sous 24 heures",
                ].map((rule) => (
                  <div key={rule} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-red mt-2 flex-shrink-0" />
                    <p className="font-body text-sm text-graphite/80">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="font-body text-[10px] uppercase tracking-widest text-red font-medium">
                Exclusion
              </span>
              <h2 className="font-heading text-3xl md:text-4xl mt-3 leading-snug">
                Motifs d&apos;exclusion immédiate.
              </h2>
              <div className="bg-red/5 border border-red/20 p-6">
                <div className="space-y-4">
                  {[
                    "Conduite sous influence, exclusion immédiate",
                    "5 infractions en 12 mois",
                    "Non-paiement supérieur à 30 jours",
                    "Condamnation pénale liée à la conduite",
                    "Fraude ou fausse déclaration lors du KYC",
                    "Comportement portant atteinte à la réputation du club",
                  ].map((rule) => (
                    <div key={rule} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-red mt-2 flex-shrink-0" />
                      <p className="font-body text-sm text-graphite/80">
                        {rule}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="font-body text-xs text-graphite/40 mt-6">
                  En cas de faute grave, l&apos;exclusion prend effet
                  immédiatement. Le copropriétaire exclu dispose de 3 mois pour
                  céder sa part.
                </p>
              </div>
            </div>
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
            Un entretien confidentiel d&apos;une heure suffit. Nous répondons
            sous 48 heures.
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
