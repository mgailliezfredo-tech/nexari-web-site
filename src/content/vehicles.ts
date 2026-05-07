export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  hp: number;
  topSpeed: number;
  acceleration: number;
  color: string;
  signature: string;
  description: string;
  available: boolean;
  engine: string;
  transmission: string;
  /** Full vehicle price */
  price: number;
  /** Entry cost per copropriétaire (25%) */
  entryPerShare: number;
  /** Monthly recurring per copropriétaire */
  monthlyPerShare: number;
  /** Annual costs per copropriétaire */
  annualPerShare: number;
  /** All-in monthly option */
  allInMonthly: number;
}

export const vehicles = [
  {
    id: "ptarga-005",
    slug: "porsche-911-targa-4s",
    brand: "Porsche",
    model: "911 Targa 4S",
    year: 2025,
    hp: 480,
    topSpeed: 304,
    acceleration: 3.6,
    color: "Argent GT",
    engine: "Flat-six biturbo 3.0L",
    transmission: "PDK 8 rapports · intégrale",
    signature: "Le toit ouvert le plus iconique de l'automobile",
    description:
      "Flat-six biturbo 3.0L de 480 ch, transmission intégrale 4S, et le toit Targa rétractable signature qui fait sa légende depuis 1965. La Targa 4S 2025 marie l'âme du roadster à la rigueur du coupé — une 911 à part.",
    available: true,
    price: 216000,
    entryPerShare: 65014,
    monthlyPerShare: 81,
    annualPerShare: 2680,
    allInMonthly: 500,
  },
  {
    id: "vntg-001",
    slug: "aston-martin-vantage",
    brand: "Aston Martin",
    model: "Vantage",
    year: 2024,
    hp: 665,
    topSpeed: 325,
    acceleration: 3.5,
    color: "Vert British Racing",
    engine: "V8 biturbo 4.0L (AMG)",
    transmission: "ZF 8 rapports · propulsion",
    signature: "L'élégance britannique pure-sang",
    description:
      "Le V8 biturbo de 4.0L d'AMG offre 665 chevaux dans un châssis affûté. La Vantage 2024 incarne la quintessence du Grand Tourisme britannique : raffinée, brutale, intemporelle.",
    available: true,
    price: 265000,
    entryPerShare: 79188,
    monthlyPerShare: 88,
    annualPerShare: 3321,
    allInMonthly: 650,
  },
  {
    id: "f812-002",
    slug: "ferrari-812-superfast",
    brand: "Ferrari",
    model: "812 Superfast",
    year: 2023,
    hp: 800,
    topSpeed: 340,
    acceleration: 2.9,
    color: "Rosso Corsa",
    engine: "V12 atmosphérique 6.5L",
    transmission: "DCT 7 rapports · propulsion",
    signature: "Le dernier V12 atmosphérique de Maranello",
    description:
      "800 chevaux issus d'un V12 6.5L atmosphérique hurlant jusqu'à 8 900 tr/min. La 812 Superfast est un hommage rugissant à l'héritage Ferrari, sans assistance électrique, sans compromis.",
    available: true,
    price: 387000,
    entryPerShare: 114108,
    monthlyPerShare: 86,
    annualPerShare: 3127,
    allInMonthly: 600,
  },
  {
    id: "p911-003",
    slug: "porsche-911-turbo-s",
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2024,
    hp: 650,
    topSpeed: 330,
    acceleration: 2.7,
    color: "Gris Craie",
    engine: "Flat-six biturbo 3.8L",
    transmission: "PDK 8 rapports · intégrale",
    signature: "L'icône allemande qui défie toute logique",
    description:
      "Le flat-six biturbo 3.8L développe 650 ch et propulse la 911 Turbo S de 0 à 100 km/h en 2.7 secondes. Utilisable au quotidien, dévastatrice sur circuit.",
    available: true,
    price: 292500,
    entryPerShare: 87008,
    monthlyPerShare: 84,
    annualPerShare: 3145,
    allInMonthly: 550,
  },
  {
    id: "lrev-004",
    slug: "lamborghini-revuelto",
    brand: "Lamborghini",
    model: "Revuelto",
    year: 2024,
    hp: 1015,
    topSpeed: 350,
    acceleration: 2.5,
    color: "Arancio Apodis",
    engine: "V12 6.5L + 3 moteurs électriques",
    transmission: "DCT 8 rapports · intégrale hybride",
    signature: "Le V12 hybride qui annonce le futur",
    description:
      "1015 chevaux combinés : V12 6.5L atmosphérique et trois moteurs électriques. La Revuelto est la première Lamborghini hybride rechargeable, héritière directe de l'Aventador, propulsée vers une nouvelle ère.",
    available: true,
    price: 615000,
    entryPerShare: 179813,
    monthlyPerShare: 95,
    annualPerShare: 5371,
    allInMonthly: 900,
  },
  {
    id: "gt3rs-006",
    slug: "porsche-911-gt3-rs",
    brand: "Porsche",
    model: "911 GT3 RS",
    year: 2024,
    hp: 525,
    topSpeed: 296,
    acceleration: 3.2,
    color: "Au choix des copropriétaires",
    engine: "Flat-six atmosphérique 4.0L",
    transmission: "PDK 7 rapports · propulsion",
    signature: "La piste, sans compromis",
    description:
      "525 chevaux issus d'un flat-six 4.0L atmosphérique. Aileron DRS actif, aérodynamique dérivée de la compétition, châssis affûté au millimètre. La 911 GT3 RS 992 est le modèle le plus exclusif et le plus rare de la gamme Porsche. Conçue pour le circuit, homologuée pour la route.",
    available: true,
    price: 270000,
    entryPerShare: 80348,
    monthlyPerShare: 90,
    annualPerShare: 3475,
    allInMonthly: 650,
  },
  {
    id: "gt4rs-007",
    slug: "porsche-718-cayman-gt4-rs",
    brand: "Porsche",
    model: "718 Cayman GT4 RS",
    year: 2024,
    hp: 500,
    topSpeed: 315,
    acceleration: 3.4,
    color: "Au choix des copropriétaires",
    engine: "Flat-six atmosphérique 4.0L",
    transmission: "PDK 7 rapports · propulsion",
    signature: "Le moteur central qui défie les 911",
    description:
      "Le même flat-six 4.0L atmosphérique de 500 ch que la 911 GT3, mais en position centrale. La 718 Cayman GT4 RS offre un équilibre et une agilité que même la 911 ne peut égaler. Moteur dérivé de la compétition, châssis allégé, comportement chirurgical.",
    available: true,
    price: 165000,
    entryPerShare: 50125,
    monthlyPerShare: 82,
    annualPerShare: 2950,
    allInMonthly: 500,
  },
] as const satisfies readonly Vehicle[];

export type VehicleId = (typeof vehicles)[number]["id"];
