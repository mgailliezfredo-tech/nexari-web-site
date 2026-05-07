"use client";

import dynamic from "next/dynamic";

const ReservationCalendar = dynamic(
  () => import("./ReservationCalendar"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[600px] flex items-center justify-center text-graphite/30 text-sm">
        Chargement du calendrier…
      </div>
    ),
  }
);

export default function ReservationCalendarClient(props: React.ComponentProps<typeof ReservationCalendar>) {
  return <ReservationCalendar {...props} />;
}
