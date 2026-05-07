import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Nexari",
  description:
    "Politique de confidentialité et traitement des données personnelles chez Nexari.",
};

export default function ConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-white">
      <h1 className="mb-8 text-4xl font-light tracking-tight">
        Politique de confidentialité
      </h1>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Responsable du traitement</h2>
        <p className="text-white/70">
          Nexari SRL, dont le siège social est situé à Bruxelles,
          Belgique, est responsable du traitement des données personnelles
          collectées via ce site, conformément au Règlement Général sur la
          Protection des Données (RGPD) et à la loi Informatique et Libertés.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Données collectées</h2>
        <p className="text-white/70">
          Nous collectons uniquement les données strictement nécessaires :
          nom, adresse email, numéro de téléphone et message lors d'une prise
          de contact ou d'une demande de réservation.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Finalités</h2>
        <p className="text-white/70">
          Vos données sont utilisées exclusivement pour répondre à vos
          demandes, gérer votre adhésion à la copropriété et vous tenir
          informé des actualités Nexari (avec votre consentement explicite).
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Durée de conservation</h2>
        <p className="text-white/70">
          Les données sont conservées pendant la durée strictement nécessaire
          aux finalités poursuivies, et au maximum 3 ans à compter du dernier
          contact pour les prospects.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Vos droits</h2>
        <p className="text-white/70">
          Conformément au RGPD, vous disposez d'un droit d'accès, de
          rectification, d'effacement, de limitation, de portabilité et
          d'opposition concernant vos données. Pour exercer ces droits,
          contactez-nous à privacy@nexari.fr.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-light">Cookies</h2>
        <p className="text-white/70">
          Ce site utilise uniquement des cookies techniques nécessaires à son
          bon fonctionnement. Aucun cookie de tracking publicitaire n'est
          déposé sans votre consentement explicite.
        </p>
      </section>
    </main>
  );
}
