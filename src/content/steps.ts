export interface OnboardingStep {
  number: number;
  id: "decouvrir" | "rejoindre" | "conduire";
  title: string;
  description: string;
  cta: string;
}

export const steps: readonly OnboardingStep[] = [
  {
    number: 1,
    id: "decouvrir",
    title: "Découvrir",
    description:
      "Explorez la collection et le modèle de copropriété. Réservez un appel découverte avec un conseiller Nexari pour comprendre comment la copropriété peut transformer votre rapport à l'automobile.",
    cta: "Réserver un échange",
  },
  {
    number: 2,
    id: "rejoindre",
    title: "Rejoindre",
    description:
      "Choisissez votre formule de copropriété et rejoignez la communauté Nexari. Signature en ligne sécurisée, accompagnement juridique inclus, accès immédiat à la plateforme de réservation.",
    cta: "Devenir copropriétaire",
  },
  {
    number: 3,
    id: "conduire",
    title: "Conduire",
    description:
      "Réservez votre véhicule en quelques clics. Récupération au point de stockage sécurisé Nexari. Roulez sereinement : assurance, entretien et conciergerie inclus dans votre adhésion.",
    cta: "Voir les véhicules",
  },
] as const;
