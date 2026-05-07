"use client";

import { useState, useCallback, useMemo } from "react";
import { Calendar, dateFnsLocalizer, type SlotInfo, type Event } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { fr } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { createClient } from "@/lib/supabase/client";
import { validateReservation, countDays, QUOTA_DAYS_PER_YEAR } from "@/lib/reservations/rules";

const locales = { fr };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

interface Reservation {
  id: string;
  start_date: string;
  end_date: string;
  departure_time?: string;
  return_time?: string;
  profile_id: string;
  status: string;
  notes?: string;
  profiles?: { first_name: string; last_name: string };
}

interface CalendarEvent extends Event {
  id: string;
  color: string;
  ownerName: string;
  isOwn: boolean;
  status: string;
}

interface Props {
  vehicleId: string;
  vehicleName: string;
  profileId: string;
  reservations: Reservation[];
  colorMap: Record<string, string>;
  nameMap: Record<string, string>;
  daysUsed: number;
}

interface BookingForm {
  startDate: string;
  endDate: string;
  departureTime: string;
  returnTime: string;
}

export default function ReservationCalendar({
  vehicleId,
  vehicleName,
  profileId,
  reservations: initialReservations,
  colorMap,
  nameMap,
  daysUsed: initialDaysUsed,
}: Props) {
  const [reservations, setReservations] = useState(initialReservations);
  const [daysUsed, setDaysUsed] = useState(initialDaysUsed);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [bookingForm, setBookingForm] = useState<BookingForm | null>(null);

  const events: CalendarEvent[] = useMemo(
    () =>
      reservations
        .filter((r) => r.status !== "cancelled")
        .map((r) => ({
          id: r.id,
          title: nameMap[r.profile_id] || "Copropriétaire",
          start: new Date(r.start_date + "T00:00:00"),
          end: new Date(r.end_date + "T23:59:59"),
          color: colorMap[r.profile_id] || "#717171",
          ownerName: nameMap[r.profile_id] || "Copropriétaire",
          isOwn: r.profile_id === profileId,
          status: r.status,
          allDay: true,
        })),
    [reservations, colorMap, nameMap, profileId]
  );

  const handleSelectSlot = useCallback(
    (slotInfo: SlotInfo) => {
      const startDate = format(slotInfo.start, "yyyy-MM-dd");
      const endDate = format(
        new Date(slotInfo.end.getTime() - 1),
        "yyyy-MM-dd"
      );

      const validation = validateReservation(startDate, endDate, daysUsed);
      if (!validation.valid) {
        setError(validation.error || "");
        setSuccess("");
        return;
      }

      setError("");
      setSuccess("");
      setBookingForm({
        startDate,
        endDate,
        departureTime: "09:00",
        returnTime: "18:00",
      });
    },
    [daysUsed]
  );

  const submitBooking = useCallback(async () => {
    if (!bookingForm) return;

    setLoading(true);
    setError("");

    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        vehicle_id: vehicleId,
        start_date: bookingForm.startDate,
        end_date: bookingForm.endDate,
        departure_time: bookingForm.departureTime,
        return_time: bookingForm.returnTime,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error);
      return;
    }

    const supabase = createClient();
    const { data: updated } = await supabase
      .from("reservations")
      .select("*, profiles (first_name, last_name)")
      .eq("vehicle_id", vehicleId)
      .order("start_date");

    if (updated) setReservations(updated);
    const days = countDays(bookingForm.startDate, bookingForm.endDate);
    setDaysUsed(daysUsed + days);
    setSuccess(`Réservation confirmée — ${days} jour${days > 1 ? "s" : ""}.`);
    setBookingForm(null);
  }, [bookingForm, vehicleId, daysUsed]);

  const handleCancelReservation = useCallback(
    async (event: CalendarEvent) => {
      if (!event.isOwn) return;
      if (event.status === "completed") return;

      const confirm = window.confirm("Annuler cette réservation ?");
      if (!confirm) return;

      setLoading(true);
      const res = await fetch(`/api/reservations?id=${event.id}`, { method: "DELETE" });
      setLoading(false);

      if (res.ok) {
        setReservations((prev) =>
          prev.map((r) => (r.id === event.id ? { ...r, status: "cancelled" } : r))
        );
        const days = countDays(
          format(event.start!, "yyyy-MM-dd"),
          format(event.end!, "yyyy-MM-dd")
        );
        setDaysUsed(Math.max(0, daysUsed - days));
        setSuccess("Réservation annulée.");
        setError("");
      }
    },
    [daysUsed]
  );

  const eventStyleGetter = (event: CalendarEvent) => ({
    style: {
      backgroundColor: event.color,
      border: "none",
      borderRadius: "2px",
      opacity: event.status === "cancelled" ? 0.3 : 0.9,
      color: "#fff",
      fontSize: "11px",
      padding: "2px 6px",
    },
  });

  const daysRemaining = QUOTA_DAYS_PER_YEAR - daysUsed;
  const usagePercent = Math.round((daysUsed / QUOTA_DAYS_PER_YEAR) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl text-graphite">{vehicleName}</h2>
          <p className="font-body text-sm text-graphite/50">
            Sélectionnez des dates sur le calendrier pour réserver.
          </p>
        </div>
        <div className="bg-white border border-graphite/10 px-5 py-3 flex items-center gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-graphite/40">Jours restants</p>
            <p className="font-heading text-xl text-graphite">
              {daysRemaining} <span className="text-sm text-graphite/40">/ {QUOTA_DAYS_PER_YEAR}</span>
            </p>
          </div>
          <div className="w-24 h-2 bg-graphite/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-red rounded-full transition-all"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {Object.entries(colorMap).map(([pid, color]) => (
          <div key={pid} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="font-body text-xs text-graphite/60">
              {nameMap[pid] || "Copropriétaire"}
              {pid === profileId && " (vous)"}
            </span>
          </div>
        ))}
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red/5 border border-red/20 px-4 py-3 text-sm text-red">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Calendar */}
      <div className="bg-white border border-graphite/10 p-4" style={{ minHeight: 600 }}>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          selectable
          onSelectSlot={handleSelectSlot}
          onSelectEvent={(event) => handleCancelReservation(event as CalendarEvent)}
          eventPropGetter={(event) => eventStyleGetter(event as CalendarEvent)}
          views={["month"]}
          defaultView="month"
          culture="fr"
          messages={{
            today: "Aujourd'hui",
            previous: "←",
            next: "→",
            month: "Mois",
            noEventsInRange: "Aucune réservation.",
          }}
          style={{ height: 550 }}
          popup
        />
      </div>

      {/* Booking form modal */}
      {bookingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white border border-graphite/10 p-6 w-full max-w-md mx-4">
            <h3 className="font-heading text-lg text-graphite mb-4">Nouvelle réservation</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-graphite/40 mb-1">Départ</label>
                  <p className="font-heading text-sm text-graphite">
                    {format(new Date(bookingForm.startDate), "d MMM yyyy", { locale: fr })}
                  </p>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-graphite/40 mb-1">Retour</label>
                  <p className="font-heading text-sm text-graphite">
                    {format(new Date(bookingForm.endDate), "d MMM yyyy", { locale: fr })}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-graphite/40 mb-1">Heure de départ</label>
                  <select
                    value={bookingForm.departureTime}
                    onChange={(e) => setBookingForm({ ...bookingForm, departureTime: e.target.value })}
                    className="w-full border border-graphite/15 px-3 py-2 text-sm focus:outline-none focus:border-red bg-white"
                  >
                    {Array.from({ length: 11 }, (_, i) => {
                      const h = String(9 + i).padStart(2, "0") + ":00";
                      return <option key={h} value={h}>{h}</option>;
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-graphite/40 mb-1">Heure de retour</label>
                  <select
                    value={bookingForm.returnTime}
                    onChange={(e) => setBookingForm({ ...bookingForm, returnTime: e.target.value })}
                    className="w-full border border-graphite/15 px-3 py-2 text-sm focus:outline-none focus:border-red bg-white"
                  >
                    {Array.from({ length: 11 }, (_, i) => {
                      const h = String(9 + i).padStart(2, "0") + ":00";
                      return <option key={h} value={h}>{h}</option>;
                    })}
                  </select>
                </div>
              </div>
              <p className="text-xs text-graphite/40">
                {countDays(bookingForm.startDate, bookingForm.endDate)} jour{countDays(bookingForm.startDate, bookingForm.endDate) > 1 ? "s" : ""} · {daysRemaining - countDays(bookingForm.startDate, bookingForm.endDate)} jours restants après
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={submitBooking}
                  disabled={loading}
                  className="flex-1 bg-red text-white py-2.5 text-xs uppercase tracking-widest hover:bg-red/90 transition-colors disabled:opacity-50"
                >
                  {loading ? "Confirmation…" : "Confirmer"}
                </button>
                <button
                  onClick={() => setBookingForm(null)}
                  className="flex-1 border border-graphite/15 py-2.5 text-xs uppercase tracking-widest text-graphite/60 hover:text-graphite transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <p className="text-xs text-graphite/40 text-center">Chargement…</p>
      )}

      {/* Rules reminder */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-graphite/40">
        <div className="border-l-2 border-graphite/10 pl-3">
          <p className="font-medium text-graphite/60">Haute saison</p>
          <p>Mai → Septembre : 7 jours max consécutifs</p>
        </div>
        <div className="border-l-2 border-graphite/10 pl-3">
          <p className="font-medium text-graphite/60">Hors saison</p>
          <p>Octobre → Avril : 14 jours max consécutifs</p>
        </div>
        <div className="border-l-2 border-graphite/10 pl-3">
          <p className="font-medium text-graphite/60">Annulation</p>
          <p>&gt;7j : gratuite · 2-7j : jours décomptés · &lt;48h : 200 €</p>
        </div>
      </div>
    </div>
  );
}
