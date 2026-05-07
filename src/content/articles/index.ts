export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: "automobile" | "copropriete" | "lifestyle" | "technique";
  readTime: number;
  image?: string;
  content: string;
  faq: ArticleFAQ[];
}

export const articles: Article[] = [
  {
    slug: "cout-reel-supercar-belgique",
    title: "Coût réel d'une supercar en Belgique : analyse complète des frais de possession",
    excerpt:
      "Posséder une voiture de luxe en Belgique coûte bien plus que le prix d'achat. Dépréciation, assurance omnium, taxe de circulation, entretien concessionnaire : voici les vrais chiffres.",
    date: "2026-04-18",
    author: "Nexari",
    category: "automobile",
    readTime: 8,
    image: "/vehicles/porsche-911-turbo-s-34.webp",
    content: `
Acheter une **voiture de luxe** en Belgique est un rêve pour beaucoup d'amateurs d'automobile. Mais entre le prix affiché en concession et le **coût réel de possession** sur quatre ans, l'écart est considérable. Cet article détaille chaque poste de dépense pour un propriétaire unique de **supercar à Bruxelles**, et compare avec le modèle de **copropriété automobile** proposé par Nexari.

## La dépréciation : le poste le plus lourd

Une **Porsche 911 Turbo S** achetée neuve à 292 500 € perd en moyenne 8 à 15 % de sa valeur chaque année. La première année est la plus douloureuse : environ 23 400 € de perte sèche. Sur quatre ans, la **dépréciation** représente à elle seule près de 80 000 €.

Ce chiffre est souvent sous-estimé par les acheteurs. Contrairement à l'immobilier, une **voiture de luxe** ne prend pas de valeur avec le temps. Certains modèles collectors font exception, mais ils restent rares et imprévisibles.

## Assurance omnium : un poste incompressible

En **Belgique**, l'**assurance omnium** tous risques pour un véhicule de catégorie supercar coûte entre 6 000 et 8 000 € par an. Ce montant couvre la responsabilité civile, les dommages matériels, le vol, l'incendie et le bris de glace.

Pour une **Ferrari 812 Superfast** ou une **Lamborghini Revuelto**, les primes sont encore plus élevées, pouvant atteindre 10 000 € annuels. Sur quatre ans, l'assurance représente un budget de 24 000 à 40 000 €.

## Entretien concessionnaire : la qualité a un prix

L'**entretien** d'une supercar ne se fait pas chez un garagiste de quartier. Les constructeurs comme **Porsche**, **Ferrari** et **Aston Martin** exigent un entretien dans leur réseau agréé pour maintenir la garantie.

Une révision annuelle chez **Porsche Centre** coûte entre 2 500 et 4 000 €. Les **pneus** haute performance (Michelin Pilot Sport Cup 2) représentent 1 200 € par jeu. Les **freins** céramique, quand ils sont au programme, dépassent facilement 3 000 €.

Sur quatre ans, le budget **entretien concessionnaire** se situe entre 12 000 et 20 000 €, selon le véhicule et l'intensité d'utilisation.

## Taxe de circulation et TMC en Belgique

En Région de **Bruxelles**-Capitale, la **taxe de circulation** pour un véhicule de 19 CV fiscaux (911 Turbo S) s'élève à 463 € par an. Pour un 32 CV fiscal (Ferrari 812), elle grimpe à 950 € par an.

La **TMC** (taxe de mise en circulation), payée une seule fois à l'achat, se monte à environ 1 527 € pour la plupart des supercars immatriculées à **Bruxelles**.

## Stockage sécurisé : une nécessité en ville

À **Bruxelles**, garer une **voiture de luxe** dans la rue est impensable. Un box de **stockage sécurisé** avec alarme, caméras et accès contrôlé coûte entre 200 et 400 € par mois, soit 9 600 à 19 200 € sur quatre ans.

## Le bilan sur quatre ans

| Poste | Coût sur 4 ans |
|---|---|
| Dépréciation | 80 000 € |
| Assurance omnium | 28 000 € |
| Entretien concessionnaire | 16 000 € |
| Taxes (circulation + TMC) | 3 400 € |
| Stockage sécurisé | 14 400 € |
| **Total hors achat** | **141 800 €** |

Ajouté au prix d'achat de 292 500 €, le **coût total de possession** sur quatre ans dépasse **434 000 €** pour un véhicule utilisé en moyenne 20 à 30 jours par an. Le coût par jour de conduite dépasse 750 €.

## L'alternative : la copropriété automobile Nexari

Avec le modèle de **copropriété automobile** Nexari à **Bruxelles**, quatre **copropriétaires** se partagent l'achat et tous les frais. Chaque copropriétaire paie environ 87 000 € à l'entrée et une **mensualité tout inclus** de 550 €.

Sur quatre ans, le coût total par copropriétaire est d'environ 113 000 € pour 82 jours d'usage par an. Le **coût par jour** descend à environ 93 €, soit huit fois moins qu'en propriété individuelle.

La **copropriété de voiture de luxe** ne sacrifie rien : vous êtes **propriétaire légal** du véhicule, l'**assurance omnium** est incluse, l'**entretien concessionnaire** agréé est géré par la **conciergerie** Nexari, et le véhicule est stocké dans un **garage sécurisé** à **Bruxelles**.
    `.trim(),
    faq: [
      {
        question: "Combien coûte réellement une supercar par an en Belgique ?",
        answer: "En comptant dépréciation, assurance omnium, entretien concessionnaire, taxe de circulation et stockage sécurisé, le coût annuel moyen se situe entre 30 000 et 40 000 € pour un véhicule de type Porsche 911 Turbo S ou Ferrari 812.",
      },
      {
        question: "La copropriété automobile est-elle moins chère que la propriété individuelle ?",
        answer: "Oui. Sur 4 ans, un copropriétaire Nexari (part de 25 %) paie environ 113 000 € tout compris, contre plus de 434 000 € en propriété individuelle pour le même véhicule.",
      },
      {
        question: "Combien de jours par an peut-on conduire en copropriété ?",
        answer: "Chaque copropriétaire (25 %) dispose de 85 jours d'usage par an, soit bien plus que la moyenne de 20 à 30 jours d'un propriétaire unique de supercar.",
      },
      {
        question: "Quels frais sont inclus dans la copropriété Nexari ?",
        answer: "L'assurance omnium, l'entretien concessionnaire agréé, le stockage sécurisé 24/7, le nettoyage professionnel, la taxe de circulation et la conciergerie sont tous inclus dans la mensualité.",
      },
    ],
  },
  {
    slug: "societe-simple-copropriete-automobile",
    title: "Société simple en Belgique : la structure idéale pour un club automobile privé",
    excerpt:
      "Pourquoi la société simple belge est le meilleur choix juridique pour la copropriété de voitures de luxe. Transparence fiscale, coût réduit, protection des copropriétaires.",
    date: "2026-04-11",
    author: "Nexari",
    category: "copropriete",
    readTime: 7,
    image: "/sections/circuit-coast.jpg",
    content: `
Lorsque plusieurs personnes souhaitent acheter une **voiture de luxe** ensemble en **Belgique**, la question de la **structure juridique** est incontournable. Quel cadre choisir pour protéger chaque **copropriétaire**, garantir la **transparence fiscale** et minimiser les coûts ? Chez Nexari, la réponse est la **société simple**.

## Qu'est-ce qu'une société simple en droit belge ?

La **société simple** (maatschap en néerlandais) est prévue par les articles 4:1 et suivants du **Code des Sociétés et des Associations** belge. C'est la forme de société la plus légère du droit belge : pas de personnalité juridique propre, pas de capital minimum, pas de comptabilité formelle sous 500 000 € de chiffre d'affaires.

Pour la **copropriété automobile**, cela signifie une structure simple, rapide à mettre en place et peu coûteuse. Chaque **copropriétaire** est associé à parts égales (25 % pour quatre personnes) et participe aux décisions selon des règles claires définies dans les statuts.

## Pourquoi pas une SRL pour chaque véhicule ?

La **SRL** (société à responsabilité limitée) est la structure la plus connue en **Belgique**. Mais pour la **copropriété d'une voiture de luxe**, elle présente des inconvénients majeurs.

Le **coût de création** d'une SRL se situe entre 5 000 et 10 000 € par véhicule, contre 3 000 à 6 000 € pour une **société simple**. La **fiscalité** est opaque : 25 % d'impôt sur les sociétés, contre zéro pour la société simple qui est fiscalement transparente. La **comptabilité** est lourde : bilan annuel obligatoire, possible commissaire aux comptes. Le coût récurrent atteint 2 000 € par an minimum.

## Les avantages de la société simple pour un club automobile

### Transparence fiscale totale

Contrairement à une SRL, la **société simple** n'est pas imposée au niveau de la société. Chaque **copropriétaire** déclare sa quote-part dans sa déclaration personnelle. Pas de double imposition, pas de complexité comptable.

### Coût de création réduit

La création d'une **société simple** pour un véhicule coûte entre 3 000 et 6 000 €. Ce montant inclut la rédaction des statuts, l'enregistrement à la **BCE** (Banque-Carrefour des Entreprises) et la déclaration au registre **UBO**.

### Gérant statutaire irrévocable

Le gestionnaire de flotte (Nexari) est désigné comme **gérant statutaire irrévocable** dans les statuts de la société simple. Cette protection, prévue par l'article 4:9 du **Code des Sociétés**, garantit la continuité de la gestion et empêche un copropriétaire isolé de bloquer le fonctionnement.

### Protection de chaque copropriétaire

Les décisions se prennent selon quatre niveaux clairement définis dans les statuts :

**Gestion courante** : déléguée intégralement à Nexari (entretien, assurance, stockage, conciergerie).

**Décision ordinaire** (majorité simple) : changement de prestataire, modification mineure du planning.

**Décision extraordinaire** (majorité qualifiée ≥ 2/3) : modifications esthétiques du véhicule.

**Décision fondamentale** (unanimité) : vente du véhicule, modification des parts, dissolution de la société.

## L'immatriculation du véhicule

Le véhicule est immatriculé au nom de la **société simple** auprès du **DIV** à **Bruxelles**. Le certificat d'immatriculation précise explicitement que le titulaire n'est pas nécessairement le propriétaire du véhicule. La preuve de **copropriété** repose sur le contrat (Convention de Copropriété) signé par les quatre associés.

## Signature électronique via itsme®

Depuis avril 2024, les notaires belges signent des actes authentiques via **itsme®**. La **signature électronique qualifiée** (QES) a la même valeur juridique qu'une signature manuscrite, conformément au règlement européen **eIDAS** (article 25.2).

Chez Nexari, tous les contrats de **copropriété automobile** sont signés via itsme®, avec horodatage qualifié. Rapide, sécurisé, juridiquement inattaquable.

## En pratique chez Nexari

Chaque véhicule de la flotte Nexari à **Bruxelles** est détenu par une **société simple** dédiée. Les quatre **copropriétaires** sont associés à parts égales. Nexari est désigné gérant statutaire avec mandat de gestion complet couvrant l'**assurance omnium**, l'**entretien concessionnaire**, le **stockage sécurisé** et la **conciergerie**.

Cette structure combine la souplesse d'une **copropriété** informelle avec la rigueur juridique d'une société encadrée par le droit belge.
    `.trim(),
    faq: [
      {
        question: "Quelle est la structure juridique utilisée par Nexari ?",
        answer: "Nexari utilise la société simple (maatschap), prévue par le Code des Sociétés et des Associations belge. Elle offre transparence fiscale, coût réduit et protection juridique pour chaque copropriétaire.",
      },
      {
        question: "La société simple est-elle fiscalement transparente ?",
        answer: "Oui. Contrairement à une SRL, la société simple n'est pas imposée au niveau de la société. Chaque copropriétaire déclare sa quote-part dans sa déclaration personnelle.",
      },
      {
        question: "Qui gère le véhicule dans une société simple ?",
        answer: "Nexari est désigné gérant statutaire irrévocable avec un mandat de gestion complet. La gestion courante est entièrement déléguée, les décisions majeures sont prises par vote des copropriétaires.",
      },
      {
        question: "Combien coûte la création d'une société simple pour un véhicule ?",
        answer: "Entre 3 000 et 6 000 € par véhicule, incluant les statuts, l'enregistrement BCE et la déclaration UBO. C'est nettement moins qu'une SRL (5 000 à 10 000 €).",
      },
    ],
  },
  {
    slug: "entretien-porsche-centre-agree",
    title: "Entretien Porsche en centre agréé : pourquoi c'est indispensable pour votre supercar",
    excerpt:
      "Garantie constructeur, pièces d'origine, techniciens certifiés Porsche. L'entretien en centre agréé protège votre voiture de luxe et préserve sa valeur résiduelle en Belgique.",
    date: "2026-04-04",
    author: "Nexari",
    category: "technique",
    readTime: 7,
    image: "/vehicles/porsche-911-turbo-s-34.webp",
    content: `
Pour une **voiture de luxe**, l'**entretien** n'est pas une option. C'est une obligation qui impacte directement la **valeur résiduelle** du véhicule et la sécurité de chaque conducteur. Cet article explique pourquoi confier votre **Porsche**, **Ferrari** ou **Aston Martin** à un **centre agréé** est la seule option raisonnable, et comment la **copropriété automobile** Nexari à **Bruxelles** gère cette question.

## Garantie constructeur : la condition sine qua non

Les constructeurs de **supercars** comme **Porsche**, **Ferrari**, **Lamborghini** et **Aston Martin** conditionnent leur **garantie** à un **entretien** réalisé exclusivement dans leur réseau agréé. Un passage chez un mécanicien indépendant, même compétent, peut annuler la garantie constructeur.

Pour un véhicule dont la valeur dépasse 200 000 €, perdre la **garantie** représente un risque financier considérable. Un moteur flat-six **Porsche** coûte plus de 25 000 € en remplacement. Un V12 **Ferrari** dépasse les 50 000 €.

## Pièces d'origine et techniciens certifiés

Les **centres agréés** utilisent exclusivement des **pièces d'origine** (OEM). Chaque composant est conçu, testé et validé par le constructeur pour le modèle exact du véhicule. La compatibilité, la qualité et la durabilité sont garanties.

Les techniciens sont formés directement par le constructeur. Chez **Porsche Centre**, chaque mécanicien suit un programme de certification continue. Les outils de diagnostic sont identiques à ceux utilisés en usine.

## Historique d'entretien traçable

Chaque intervention en **centre agréé** est enregistrée dans le carnet d'**entretien** numérique du constructeur. Cet historique complet est un argument de vente majeur lors de la revente du véhicule.

Un véhicule avec un historique **entretien concessionnaire** complet se revend 10 à 15 % plus cher qu'un véhicule identique sans suivi. Sur une **Porsche 911 Turbo S** à 292 500 €, cela représente 30 000 à 45 000 € de différence.

## Le programme Ferrari Genuine Maintenance

**Ferrari** offre un programme de **maintenance gratuite** de 7 ans (Ferrari Genuine Maintenance) sur ses modèles récents comme la **812 Superfast**. Ce programme couvre les révisions, les filtres, les liquides et les contrôles standard.

Pour un **copropriétaire** Nexari, cela signifie que les frais de **maintenance** de la **Ferrari 812** sont à **zéro euro** pendant les sept premières années. C'est un avantage considérable qui compense le ticket d'entrée plus élevé de ce véhicule.

## Les coûts d'entretien par marque

### Porsche

Révision annuelle au **Porsche Centre** : 2 500 à 4 000 €. **Pneus** Michelin Pilot Sport Cup 2 : 1 200 € par jeu. **Freins** carbone-céramique (PCCB) : 8 000 € au remplacement. Vidange + filtres : 500 à 800 €.

### Ferrari

Révision standard (hors Genuine Maintenance) : 3 000 à 5 000 €. **Pneus** : 1 500 € par jeu. Embrayage DCT : 5 000 à 8 000 €. Courroie de distribution (V8) : 3 000 à 4 000 €.

### Aston Martin

Révision annuelle chez **Aston Martin Brussels** : 2 500 à 4 000 €. Les pièces **Aston Martin** sont parmi les plus chères du marché en raison de la rareté. **Assurance** majorée de 15 à 25 % par rapport à **Porsche** selon les courtiers belges.

## Comment Nexari gère l'entretien

Chez Nexari, chaque véhicule de la flotte est entretenu exclusivement chez le **concessionnaire agréé** correspondant à **Bruxelles** et en **Belgique** :

Le **Porsche Centre** à Louvain-la-Neuve gère les 911 Targa 4S, Turbo S, GT3 RS et GT4 RS. **Aston Martin Brussels** s'occupe de la Vantage. **Ferrari Brussels** assure le suivi de la 812 Superfast. **Lamborghini Brussels** prend en charge la Revuelto.

Les révisions sont planifiées proactivement par la **conciergerie** Nexari. Le **copropriétaire** n'a rien à gérer : le véhicule part en révision, revient propre et prêt à rouler. Les frais sont couverts par la **mensualité tout inclus**.

## Conclusion

Confier l'**entretien** de votre **supercar** à un **centre agréé** n'est pas un luxe. C'est la seule façon de préserver la **garantie**, la **valeur résiduelle** et la sécurité du véhicule. Avec la **copropriété automobile** Nexari à **Bruxelles**, cette exigence est remplie automatiquement, sans effort de votre part.
    `.trim(),
    faq: [
      {
        question: "Pourquoi l'entretien en centre agréé est-il important pour une supercar ?",
        answer: "L'entretien en centre agréé préserve la garantie constructeur, utilise des pièces d'origine, et maintient un historique traçable qui protège la valeur résiduelle du véhicule.",
      },
      {
        question: "Ferrari offre-t-elle un programme de maintenance gratuite ?",
        answer: "Oui. Le programme Ferrari Genuine Maintenance couvre 7 ans de maintenance gratuite incluant révisions, filtres, liquides et contrôles standard.",
      },
      {
        question: "Qui gère l'entretien des véhicules chez Nexari ?",
        answer: "La conciergerie Nexari planifie proactivement toutes les révisions chez le concessionnaire agréé correspondant (Porsche Centre, Ferrari Brussels, etc.). Le copropriétaire n'a rien à gérer.",
      },
      {
        question: "L'entretien chez un garage indépendant annule-t-il la garantie ?",
        answer: "Pour les marques comme Porsche, Ferrari et Aston Martin, un entretien hors réseau agréé peut effectivement annuler la garantie constructeur et affecter la valeur de revente.",
      },
    ],
  },
];
