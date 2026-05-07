"use client";

import {
  useEffect,
  useRef,
  useState,
  type FC,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReservationModal } from "@/lib/use-reservation-modal";

export interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  vehicleId: string | null;
  vehicleName: string | null;
}

type Status = "idle" | "submitting" | "success" | "error";

const DURATIONS = [
  { value: 4, label: "4 heures" },
  { value: 24, label: "24 heures" },
  { value: 72, label: "Week-end (72h)" },
];

const ReservationModal: FC<ReservationModalProps> = ({
  open,
  onClose,
  vehicleId,
  vehicleName,
}) => {
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState<number>(24);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => firstFieldRef.current?.focus(), 50);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStatus("idle");
      setErrorMsg(null);
      setDate("");
      setDuration(24);
      setMessage("");
    }
  }, [open]);

  const handleTrap = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!vehicleId) return;
    setStatus("submitting");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId,
          date: date ? new Date(date).toISOString() : "",
          duration,
          copropriétaireId: "web-guest",
          message: message || undefined,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Erreur lors de la réservation");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-graphite/95 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleTrap}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl bg-graphite border border-white/10 p-8 md:p-10 text-white"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white border border-white/20 hover:border-white/60 transition-colors"
            >
              ×
            </button>

            <p className="font-body text-xs uppercase tracking-widest text-white/60 mb-2">
              Réservation
            </p>
            <h2
              id="reservation-title"
              className="font-heading text-3xl md:text-4xl mb-6"
            >
              {vehicleName ?? "Véhicule"}
            </h2>

            {status === "success" ? (
              <div className="py-8 text-center">
                <p className="font-heading text-2xl mb-2">Demande envoyée</p>
                <p className="text-white/70 mb-6">
                  Nous reviendrons vers vous très rapidement.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-white/40 px-6 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-graphite transition-colors"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="reservation-date"
                    className="block text-xs uppercase tracking-widest text-white/60 mb-2"
                  >
                    Date & heure
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="reservation-date"
                    type="datetime-local"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent border border-white/20 focus:border-white px-4 py-3 text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reservation-duration"
                    className="block text-xs uppercase tracking-widest text-white/60 mb-2"
                  >
                    Durée
                  </label>
                  <select
                    id="reservation-duration"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full bg-graphite border border-white/20 focus:border-white px-4 py-3 text-white outline-none transition-colors"
                  >
                    {DURATIONS.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reservation-message"
                    className="block text-xs uppercase tracking-widest text-white/60 mb-2"
                  >
                    Message (optionnel)
                  </label>
                  <textarea
                    id="reservation-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-transparent border border-white/20 focus:border-white px-4 py-3 text-white outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-400" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full border border-white px-6 py-4 text-sm uppercase tracking-widest hover:bg-white hover:text-graphite transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "Envoi…" : "Confirmer la demande"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReservationModal;

/**
 * Client island combining trigger button + modal, driven by the
 * `useReservationModal` zustand store. Used in server components.
 */
export const ReserveCta: FC<{ vehicleId: string; vehicleName: string }> = ({
  vehicleId,
  vehicleName,
}) => {
  const open = useReservationModal((s) => s.open);
  const storeVehicleId = useReservationModal((s) => s.vehicleId);
  const storeVehicleName = useReservationModal((s) => s.vehicleName);
  const openModal = useReservationModal((s) => s.openModal);
  const closeModal = useReservationModal((s) => s.closeModal);

  const isOpenForThis = open && storeVehicleId === vehicleId;

  return (
    <>
      <button
        type="button"
        onClick={() => openModal(vehicleId, vehicleName)}
        className="inline-flex items-center gap-3 border border-white px-8 py-4 text-sm uppercase tracking-widest text-white hover:bg-white hover:text-graphite transition-colors"
      >
        Réserver
        <span aria-hidden="true">→</span>
      </button>
      <ReservationModal
        open={isOpenForThis}
        onClose={closeModal}
        vehicleId={storeVehicleId}
        vehicleName={storeVehicleName}
      />
    </>
  );
};
