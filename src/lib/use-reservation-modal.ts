"use client";

import { create } from "zustand";

interface ReservationModalState {
  open: boolean;
  vehicleId: string | null;
  vehicleName: string | null;
  openModal: (vehicleId: string, vehicleName: string) => void;
  closeModal: () => void;
}

export const useReservationModal = create<ReservationModalState>((set) => ({
  open: false,
  vehicleId: null,
  vehicleName: null,
  openModal: (vehicleId, vehicleName) =>
    set({ open: true, vehicleId, vehicleName }),
  closeModal: () => set({ open: false }),
}));
