/**
 * NEXARI Reservation Business Rules
 * R1: 85 days/year per co-owner
 * R2: Max 14 consecutive days off-season, 7 in high season (May-Sep)
 * R4: Reservations open 30 days ahead (60 for priority week)
 * R5: Cancellation penalties
 */

export const QUOTA_DAYS_PER_YEAR = 85;

export function isHighSeason(date: Date): boolean {
  const month = date.getMonth(); // 0-indexed
  return month >= 4 && month <= 8; // May (4) to September (8)
}

export function getMaxConsecutiveDays(startDate: Date, endDate: Date): number {
  // If any day falls in high season, limit is 7
  const current = new Date(startDate);
  while (current <= endDate) {
    if (isHighSeason(current)) return 7;
    current.setDate(current.getDate() + 1);
  }
  return 14;
}

export function countDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function getBookingWindowStart(): Date {
  const now = new Date();
  now.setDate(now.getDate() + 1); // minimum J+1
  return now;
}

export function getBookingWindowEnd(): Date {
  const now = new Date();
  now.setDate(now.getDate() + 30);
  return now;
}

export interface ReservationValidation {
  valid: boolean;
  error?: string;
}

export function validateReservation(
  startDate: string,
  endDate: string,
  daysUsedThisYear: number,
): ReservationValidation {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Must be in the future (J+1 minimum)
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (start < tomorrow) {
    return { valid: false, error: "La réservation doit commencer au plus tôt demain." };
  }

  // End must be >= start
  if (end < start) {
    return { valid: false, error: "La date de fin doit être après la date de début." };
  }

  // Max 30 days ahead
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 30);
  if (start > maxDate) {
    return { valid: false, error: "Réservation possible 30 jours à l'avance maximum." };
  }

  // Duration check
  const days = countDays(startDate, endDate);
  const maxDays = getMaxConsecutiveDays(start, end);
  if (days > maxDays) {
    return {
      valid: false,
      error: maxDays === 7
        ? "Maximum 7 jours consécutifs en haute saison (mai-septembre)."
        : "Maximum 14 jours consécutifs hors saison.",
    };
  }

  // Quota check
  if (daysUsedThisYear + days > QUOTA_DAYS_PER_YEAR) {
    const remaining = QUOTA_DAYS_PER_YEAR - daysUsedThisYear;
    return {
      valid: false,
      error: `Quota dépassé. Il vous reste ${remaining} jour${remaining > 1 ? "s" : ""} cette année.`,
    };
  }

  return { valid: true };
}

export function getCancellationPenalty(startDate: string): {
  daysDeducted: boolean;
  fee: number;
  message: string;
} {
  const start = new Date(startDate);
  const now = new Date();
  const daysUntil = Math.ceil((start.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (daysUntil > 7) {
    return { daysDeducted: false, fee: 0, message: "Annulation gratuite." };
  }
  if (daysUntil > 2) {
    return { daysDeducted: true, fee: 0, message: "Les jours seront décomptés de votre quota annuel." };
  }
  return { daysDeducted: true, fee: 200, message: "Jours décomptés + frais de 200 € (no-show)." };
}
