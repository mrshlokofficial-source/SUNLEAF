import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { recordAuditLog } from '@/lib/audit';
import { formatINR } from '@/lib/format';
import type { Profile, UserRole } from '@/types/database';

export function AdminCustomersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (data) setProfiles(data as Profile[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const updateProfile = async (id: string, role: UserRole, creditApproved: boolean) => {
    if (!supabase) return;
    await supabase.from('profiles').update({ role, credit_approved: creditApproved }).eq('id', id);
    await recordAuditLog({
      action: 'update_customer_role',
      entity_type: 'profile',
      entity_id: id,
      metadata: { role, creditApproved },
    });
    await load();
  };

  return (
    <AdminLayout title="Customers & Roles">
      <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-ink/10 text-ink/60 uppercase">
              <th className="py-2">Name / Email</th>
              <th className="py-2">Company / GST</th>
              <th className="py-2">Role</th>
              <th className="py-2">Credit Terms</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {profiles.map((p) => (
              <tr key={p.id}>
                <td className="py-3">
                  <p className="font-semibold text-deep">{p.full_name || 'Unnamed'}</p>
                  <p className="text-ink/65">{p.email}</p>
                </td>
                <td className="py-3">
                  <p>{p.company || '-'}</p>
                  <p className="text-ink/65">{p.gst_no || ''}</p>
                </td>
                <td className="py-3">
                  <select
                    value={p.role}
                    onChange={(e) =>
                      void updateProfile(p.id, e.target.value as UserRole, Boolean(p.credit_approved))
                    }
                    className="rounded-xl border border-ink/15 bg-cream/60 px-2.5 py-1"
                  >
                    {['customer', 'business', 'staff', 'manager', 'owner'].map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </td>
                <td className="py-3">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(p.credit_approved)}
                      onChange={(e) => void updateProfile(p.id, p.role, e.target.checked)}
                    />
                    Approved
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

interface CouponRow {
  id: string;
  code: string;
  description: string | null;
  discount_type: 'percent' | 'fixed';
  discount_value: number;
  min_order_amount: number;
  active: boolean;
}

export function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponRow[]>([]);
  const [form, setForm] = useState({
    code: '',
    description: '',
    discount_type: 'percent' as 'percent' | 'fixed',
    discount_value: 10,
    min_order_amount: 499,
  });

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('coupons').select('*').order('created_at', { ascending: false });
    if (data) setCoupons(data as CouponRow[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    await supabase.from('coupons').insert({ ...form, code: form.code.trim().toUpperCase(), active: true });
    await recordAuditLog({ action: 'create_coupon', entity_type: 'coupon', metadata: form });
    setForm({ code: '', description: '', discount_type: 'percent', discount_value: 10, min_order_amount: 499 });
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!supabase) return;
    await supabase.from('coupons').delete().eq('id', id);
    await load();
  };

  return (
    <AdminLayout title="Coupons & Discounts">
      <div className="space-y-6">
        <form onSubmit={handleCreate} className="rounded-card bg-white/90 border border-ink/10 p-5 grid gap-3 sm:grid-cols-5 items-end text-xs">
          <input
            required
            placeholder="CODE"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2 uppercase"
          />
          <select
            value={form.discount_type}
            onChange={(e) => setForm({ ...form, discount_type: e.target.value as 'percent' | 'fixed' })}
            className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2"
          >
            <option value="percent">Percent (%)</option>
            <option value="fixed">Fixed (Rs)</option>
          </select>
          <input
            type="number"
            placeholder="Value"
            value={form.discount_value}
            onChange={(e) => setForm({ ...form, discount_value: Number(e.target.value) })}
            className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2"
          />
          <input
            type="number"
            placeholder="Min Order (Rs)"
            value={form.min_order_amount}
            onChange={(e) => setForm({ ...form, min_order_amount: Number(e.target.value) })}
            className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2"
          />
          <button type="submit" className="rounded-full bg-deep px-4 py-2 font-semibold text-cream">
            Add Coupon
          </button>
        </form>

        <div className="space-y-2">
          {coupons.map((c) => (
            <div key={c.id} className="rounded-2xl bg-white/90 border border-ink/10 p-4 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-deep">{c.code}</p>
                <p className="text-ink/70">
                  {c.discount_type === 'percent' ? `${c.discount_value}% off` : `${formatINR(c.discount_value)} off`} · Min {formatINR(c.min_order_amount)}
                </p>
              </div>
              <button type="button" onClick={() => void handleDelete(c.id)} className="text-ink/40 hover:text-chilli">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

interface ShippingRuleRow {
  id: string;
  name: string;
  state: string | null;
  pincode_prefix: string | null;
  base_rate: number;
  per_kg_rate: number;
  cod_serviceable: boolean;
  estimated_days: string;
}

export function AdminShippingPage() {
  const [rules, setRules] = useState<ShippingRuleRow[]>([]);
  const [form, setForm] = useState({
    name: '',
    state: '',
    pincode_prefix: '',
    base_rate: 75,
    per_kg_rate: 35,
    cod_serviceable: true,
    estimated_days: '3-6 business days',
  });

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('shipping_rules').select('*').order('created_at', { ascending: false });
    if (data) setRules(data as ShippingRuleRow[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    await supabase.from('shipping_rules').insert({
      ...form,
      state: form.state.trim() || null,
      pincode_prefix: form.pincode_prefix.trim() || null,
      active: true,
    });
    setForm({ name: '', state: '', pincode_prefix: '', base_rate: 75, per_kg_rate: 35, cod_serviceable: true, estimated_days: '3-6 business days' });
    await load();
  };

  return (
    <AdminLayout title="Shipping & Serviceability Rules">
      <div className="space-y-6">
        <form onSubmit={handleAdd} className="rounded-card bg-white/90 border border-ink/10 p-5 grid gap-3 sm:grid-cols-3 text-xs">
          <input required placeholder="Zone Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input placeholder="State (blank = All)" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input placeholder="Pincode Prefix (e.g. 38)" value={form.pincode_prefix} onChange={(e) => setForm({ ...form, pincode_prefix: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input type="number" placeholder="Base Rate (Rs)" value={form.base_rate} onChange={(e) => setForm({ ...form, base_rate: Number(e.target.value) })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input type="number" placeholder="Per Extra Kg (Rs)" value={form.per_kg_rate} onChange={(e) => setForm({ ...form, per_kg_rate: Number(e.target.value) })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <button type="submit" className="rounded-full bg-deep px-4 py-2 font-semibold text-cream">Add Rule</button>
        </form>

        <div className="space-y-2">
          {rules.map((r) => (
            <div key={r.id} className="rounded-2xl bg-white/90 border border-ink/10 p-4 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-deep">{r.name}</p>
                <p className="text-ink/70">
                  State: {r.state || 'All'} · Pincode Prefix: {r.pincode_prefix || 'All'} · Base {formatINR(r.base_rate)} + {formatINR(r.per_kg_rate)}/kg
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!supabase) return;
                  await supabase.from('shipping_rules').delete().eq('id', r.id);
                  await load();
                }}
                className="text-ink/40 hover:text-chilli"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

interface EnquiryRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved';
  created_at: string;
}

export function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
    if (data) setEnquiries(data as EnquiryRow[]);
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <AdminLayout title="Contact Enquiries Inbox">
      <div className="space-y-3">
        {enquiries.length === 0 ? (
          <div className="rounded-card bg-white/80 p-8 text-center text-sm text-ink/65">No enquiries yet.</div>
        ) : (
          enquiries.map((eq) => (
            <div key={eq.id} className="rounded-card bg-white/90 border border-ink/10 p-5 text-xs space-y-2">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-bold text-deep text-sm">{eq.subject}</p>
                  <p className="text-ink/65">{eq.name} · {eq.email} · {eq.phone}</p>
                </div>
                <select
                  value={eq.status}
                  onChange={async (e) => {
                    if (!supabase) return;
                    await supabase.from('enquiries').update({ status: e.target.value }).eq('id', eq.id);
                    await load();
                  }}
                  className="rounded-xl border border-ink/15 bg-cream/60 px-2.5 py-1"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <p className="text-ink/85 text-sm">{eq.message}</p>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
