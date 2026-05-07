import { z } from "zod";

export const reservationSchema = z.object({
  vehicleId: z.string().min(1, "vehicleId requis"),
  date: z
    .string()
    .refine((v) => !Number.isNaN(Date.parse(v)), "Date ISO invalide"),
  duration: z
    .number()
    .int("La durée doit être un entier")
    .min(1, "Durée minimum : 1 heure")
    .max(720, "Durée maximum : 720 heures"),
  copropriétaireId: z.string().min(1, "copropriétaireId requis"),
  message: z.string().max(1000).optional(),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
