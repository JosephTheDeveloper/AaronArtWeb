import { supabase } from '@/lib/db/supabase';
import { Commission, CommissionStatus } from '@/lib/types';

// Fetch commissions for user
export async function getCommissions(userId: string) {
  const { data, error } = await supabase
    .from('commissions')
    .select('*')
    .or(`clientId.eq.${userId},artistId.eq.${userId}`)
    .order('createdAt', { ascending: false });

  if (error) throw error;
  return data as Commission[];
}

// Create new commission
export async function createCommission(
  commission: Omit<Commission, 'id' | 'createdAt' | 'updatedAt'>
) {
  const { data, error } = await supabase
    .from('commissions')
    .insert([commission])
    .select()
    .single();

  if (error) throw error;
  return data as Commission;
}

// Update commission
export async function updateCommission(
  id: string,
  updates: Partial<Commission>
) {
  const { data, error } = await supabase
    .from('commissions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Commission;
}

// Update commission status
export async function updateCommissionStatus(
  id: string,
  status: CommissionStatus
) {
  return updateCommission(id, { status, updatedAt: new Date().toISOString() });
}

// Delete commission
export async function deleteCommission(id: string) {
  const { error } = await supabase.from('commissions').delete().eq('id', id);
  if (error) throw error;
}
