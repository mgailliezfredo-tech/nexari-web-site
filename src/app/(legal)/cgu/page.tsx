import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation — Nexari",
  description:
    "Conditions générales d'utilisation du site et des services Nexari.",
};

export default function CguPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-white">
      <h1 className="mb-8 text-4xl font-light tracking-tight">
        Conditions générales d'utilisation
      </h1>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Objet</h2>
        <p className="text-white/70">
          Les présentes conditions générales d'utilisation (CGU) régissent
          l'accès et l'utilisation du site nexari.fr et des services proposés
          par Nexari SAS.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Acceptation</h2>
        <p className="text-white/70">
          L'utilisation du site implique l'acceptation pleine et entière des
          présentes CGU. Nexari se réserve le droit de modifier ces conditions
          à tout moment.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Accès au service</h2>
        <p className="text-white/70">
          Le site est accessible 24h/24 et 7j/7, sauf en cas de maintenance
          programmée ou de force majeure. Nexari ne saurait être tenue
          responsable d'une indisponibilité temporaire.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Copropriété de véhicules</h2>
        <p className="text-white/70">
          L'adhésion à la copropriété Nexari fait l'objet d'un contrat
          spécifique signé entre l'utilisateur et Nexari SAS, distinct des
          présentes CGU. Les modalités d'utilisation des véhicules,
          réservations, restitutions et responsabilités y sont détaillées.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Responsabilité</h2>
        <p className="text-white/70">
          Nexari met tout en œuvre pour offrir un contenu fiable et à jour.
          Néanmoins, Nexari ne saurait garantir l'exactitude, l'exhaustivité
          ou la pertinence des informations diffusées sur le site.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Droit applicable</h2>
        <p className="text-white/70">
          Les présentes CGU sont régies par le droit belge. Tout litige
          relatif à leur interprétation ou exécution relève de la compétence
          exclusive des tribunaux de Bruxelles.
        </p>
      </section>
    </main>
  );
}
