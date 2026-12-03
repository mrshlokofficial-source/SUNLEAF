import { supabase } from '@/lib/supabase';

export async function recordAuditLog(params: {
  action: string;
  entity_type: string;
  entity_id?: string | null;
  metadata?: Record<string, unknown>;
}) {
  if (!supabase) return;
  try {
    const { data } = await supabase.auth.getUser();
    await supabase.from('audit_log').insert({
      actor_id: data.user?.id ?? null,
      actor_email: data.user?.email ?? null,
      action: params.action,
      entity_type: params.entity_type,
      entity_id: params.entity_id ?? null,
      metadata: params.metadata ?? null,
    });
  } catch {
    // Non-blocking audit insert
  }
}
