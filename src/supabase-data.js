import { requireSupabase } from './supabase-client.js';

export async function loadMyBookings() {
  const client = requireSupabase();
  const { data: userData, error: userError } = await client.auth.getUser();
  if (userError) throw userError;
  if (!userData.user) throw new Error('You must be signed in to view bookings.');

  const { data, error } = await client
    .from('bookings')
    .select('*')
    .eq('user_id', userData.user.id)
    .order('date', { ascending: true });
  if (error) throw error;
  return data;
}
