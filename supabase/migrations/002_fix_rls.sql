-- FIX RLS POLICIES — Simplify to avoid circular dependencies
-- Execute this in Supabase SQL Editor

-- Drop all existing policies
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view co-owners profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can manage all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can view their vehicles" ON vehicles;
DROP POLICY IF EXISTS "Admins can manage all vehicles" ON vehicles;
DROP POLICY IF EXISTS "Users can view ownerships of their vehicles" ON vehicle_ownerships;
DROP POLICY IF EXISTS "Admins can manage all ownerships" ON vehicle_ownerships;
DROP POLICY IF EXISTS "Users can view reservations of their vehicles" ON reservations;
DROP POLICY IF EXISTS "Users can create own reservations" ON reservations;
DROP POLICY IF EXISTS "Users can update own reservations" ON reservations;
DROP POLICY IF EXISTS "Admins can manage all reservations" ON reservations;

-- PROFILES: simple policies
CREATE POLICY "profiles_select" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "profiles_insert" ON profiles FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "profiles_admin_all" ON profiles FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
);

-- VEHICLES: all authenticated can read
CREATE POLICY "vehicles_select" ON vehicles FOR SELECT USING (true);
CREATE POLICY "vehicles_admin_all" ON vehicles FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
);

-- VEHICLE_OWNERSHIPS: all authenticated can read
CREATE POLICY "ownerships_select" ON vehicle_ownerships FOR SELECT USING (true);
CREATE POLICY "ownerships_admin_all" ON vehicle_ownerships FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
);

-- RESERVATIONS: all authenticated can read, own can insert/update
CREATE POLICY "reservations_select" ON reservations FOR SELECT USING (true);
CREATE POLICY "reservations_insert_own" ON reservations FOR INSERT WITH CHECK (
  profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
);
CREATE POLICY "reservations_update_own" ON reservations FOR UPDATE USING (
  profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid())
);
CREATE POLICY "reservations_admin_all" ON reservations FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin')
);
