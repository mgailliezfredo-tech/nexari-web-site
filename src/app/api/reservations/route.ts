import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { validateReservation, countDays } from "@/lib/reservations/rules";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const body = await request.json();
  const { vehicle_id, start_date, end_date, departure_time, return_time, notes } = body;

  if (!vehicle_id || !start_date || !end_date) {
    return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  // Get profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Profil introuvable" }, { status: 404 });
  }

  // Verify ownership
  const { data: ownership } = await supabase
    .from("vehicle_ownerships")
    .select("id")
    .eq("profile_id", profile.id)
    .eq("vehicle_id", vehicle_id)
    .single();

  if (!ownership) {
    return NextResponse.json({ error: "Vous n'êtes pas copropriétaire de ce véhicule" }, { status: 403 });
  }

  // Get days used this year
  const currentYear = new Date().getFullYear();
  const { data: yearReservations } = await supabase
    .from("reservations")
    .select("start_date, end_date")
    .eq("profile_id", profile.id)
    .eq("vehicle_id", vehicle_id)
    .gte("start_date", `${currentYear}-01-01`)
    .lte("start_date", `${currentYear}-12-31`)
    .in("status", ["pending", "confirmed", "completed"]);

  let daysUsed = 0;
  yearReservations?.forEach((r) => {
    daysUsed += countDays(r.start_date, r.end_date);
  });

  // Validate
  const validation = validateReservation(start_date, end_date, daysUsed);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  // Check for overlapping reservations on same vehicle
  const { data: overlapping } = await supabase
    .from("reservations")
    .select("id, profiles (first_name)")
    .eq("vehicle_id", vehicle_id)
    .in("status", ["pending", "confirmed"])
    .or(`and(start_date.lte.${end_date},end_date.gte.${start_date})`);

  if (overlapping && overlapping.length > 0) {
    return NextResponse.json(
      { error: "Ces dates chevauchent une réservation existante." },
      { status: 409 }
    );
  }

  // Create reservation
  const { data: reservation, error } = await supabase
    .from("reservations")
    .insert({
      vehicle_id,
      profile_id: profile.id,
      start_date,
      end_date,
      departure_time: departure_time || "09:00",
      return_time: return_time || "18:00",
      status: "confirmed",
      notes: notes || null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ reservation }, { status: 201 });
}

export async function DELETE(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const reservationId = searchParams.get("id");

  if (!reservationId) {
    return NextResponse.json({ error: "ID requis" }, { status: 400 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("user_id", user.id)
    .single();

  // Get reservation
  const { data: reservation } = await supabase
    .from("reservations")
    .select("*")
    .eq("id", reservationId)
    .single();

  if (!reservation) {
    return NextResponse.json({ error: "Réservation introuvable" }, { status: 404 });
  }

  // Only owner or admin can cancel
  if (reservation.profile_id !== profile?.id && profile?.role !== "admin") {
    return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
  }

  const { error } = await supabase
    .from("reservations")
    .update({ status: "cancelled" })
    .eq("id", reservationId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
