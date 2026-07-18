import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Ticket } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';
import type { Coupon } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';

export function AdminCoupons() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editCoupon, setEditCoupon] = useState<Coupon | null>(null);
  const [form, setForm] = useState({ code: '', discount_percent: '10', usage_limit: '' });

  const load = () => {
    supabase.from('coupons').select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
      if (!error && data) setCoupons(data as Coupon[]);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const log = async (action: string, target: string) => {
    if (!user) return;
    await supabase.from('activity_logs').insert({ actor_id: user.id, actor_email: user.email, action, target });
  };

  const openNew = () => {
    setEditCoupon(null);
    setForm({ code: '', discount_percent: '10', usage_limit: '' });
    setShowForm(true);
  };

  const openEdit = (c: Coupon) => {
    setEditCoupon(c);
    setForm({ code: c.code, discount_percent: String(c.discount_percent), usage_limit: c.usage_limit ? String(c.usage_limit) : '' });
    setShowForm(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      code: form.code.toUpperCase(),
      discount_percent: parseFloat(form.discount_percent),
      usage_limit: form.usage_limit ? parseInt(form.usage_limit) : null,
      active: true,
    };
    if (editCoupon) {
      const { error } = await supabase.from('coupons').update(payload).eq('id', editCoupon.id);
      if (error) { toast('Failed to update coupon', 'error'); return; }
      toast('Coupon updated', 'success');
      await log('edit_coupon', form.code);
    } else {
      const { error } = await supabase.from('coupons').insert(payload);
      if (error) { toast('Failed to add coupon', 'error'); return; }
      toast('Coupon created', 'success');
      await log('add_coupon', form.code);
    }
    setShowForm(false);
    load();
  };

  const remove = async (c: Coupon) => {
    if (!confirm(`Delete coupon ${c.code}?`)) return;
    const { error } = await supabase.from('coupons').delete().eq('id', c.id);
    if (error) { toast('Failed to delete coupon', 'error'); return; }
    toast('Coupon deleted', 'success');
    await log('delete_coupon', c.code);
    load();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Coupons</h2>
          <p className="text-slate-400 text-sm">Manage discount codes</p>
        </div>
        <button onClick={openNew} className="btn-primary"><Plus className="w-5 h-5" /> Add Coupon</button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : coupons.length === 0 ? (
        <EmptyState icon={<Ticket className="w-12 h-12" />} title="No coupons yet" />
      ) : (
        <div className="space-y-2">
          {coupons.map((c) => (
            <div key={c.id} className="glass-card p-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-white">{c.code}</span>
                  <span className="badge bg-neon-green/20 text-neon-green">{c.discount_percent}% off</span>
                  {c.active && <span className="badge bg-neon-blue/20 text-neon-blue">Active</span>}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Used {c.used_count}{c.usage_limit ? ` / ${c.usage_limit}` : ''} times
                </p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(c)} className="btn-ghost p-2"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => remove(c)} className="btn-ghost p-2 text-neon-red"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={showForm} onClose={() => setShowForm(false)} title={editCoupon ? 'Edit Coupon' : 'Add Coupon'}>
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Code</label>
            <input type="text" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="SUMMER20" className="input-field font-mono" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Discount (%)</label>
            <input type="number" step="0.01" min="0" max="100" value={form.discount_percent} onChange={(e) => setForm({ ...form, discount_percent: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Usage Limit (optional)</label>
            <input type="number" min="0" value={form.usage_limit} onChange={(e) => setForm({ ...form, usage_limit: e.target.value })} placeholder="Unlimited" className="input-field" />
          </div>
          <button type="submit" className="btn-primary w-full">{editCoupon ? 'Update' : 'Create'} Coupon</button>
        </form>
      </Modal>
    </div>
  );
}
