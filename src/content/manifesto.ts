export interface Manifesto {
  title: string;
  lead: string;
  paragraphs: string[];
}

export const manifesto: Manifesto = {
  title: "Le manifeste Nexari",
  lead: "Posséder une voiture d'exception, ce n'est plus l'avoir. C'est y avoir accès, sans compromis, sans contrainte.",
  paragraphs: [
    "Nexari est née d'une conviction simple : l'exclusivité automobile ne devrait pas être une charge. Une supercar dort 95% du temps dans un garage. Elle perd de la valeur, coûte en assurance, en entretien, en taxes — pendant que son propriétaire travaille pour la financer.",
    "Nous avons inversé l'équation. Avec Nexari, vous devenez copropriétaire d'une flotte d'exception : Aston Martin, Ferrari, Porsche, Lamborghini. Vous payez une fraction du prix, vous conduisez sans souci, vous profitez vraiment.",
    "Chaque véhicule est entretenu par des spécialistes agréés. Chaque réservation est garantie. Chaque kilomètre parcouru est un kilomètre vécu — pas un kilomètre déprécié sur votre bilan personnel.",
    "Notre promesse : la passion automobile, débarrassée de ses fardeaux. La liberté de conduire ce dont on rêve, quand on en rêve. Nexari, c'est la copropriété intelligente pour les amateurs exigeants.",
  ],
};
