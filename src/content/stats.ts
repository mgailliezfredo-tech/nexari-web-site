export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export const stats: readonly Stat[] = [
  { value: 37, suffix: "%", label: "Économies vs propriété" },
  { value: 75, label: "Copropriétaires" },
  { value: 4, label: "Véhicules d'exception" },
  { value: 0, label: "Contrainte" },
] as const;
