import { useEffect, useState } from 'react';
import { Search, Ban, Shield, UserCog, Mail } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';
import type { Profile } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';

export function AdminUsers() {
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState<Profile | null>(null);
  const [editName, setEditName] = useState('');

  const load = () => {
    supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setUsers(data as Profile[]);
        setLoading(false);
      });
  };

  useEffect(load, []);

  const filtered = users.filter(
    (u) => u.email.toLowerCase().includes(search.toLowerCase()) || u.display_name.toLowerCase().includes(search.toLowerCase())
  );

  const log = async (action: string, target: string, details: Record<string, unknown> = {}) => {
    if (!currentUser) return;
    await supabase.from('activity_logs').insert({
      actor_id: currentUser.id,
      actor_email: currentUser.email,
      action,
      target,
      details,
    });
  };

  const toggleSuspend = async (u: Profile) => {
    const { error } = await supabase.from('profiles').update({ suspended: !u.suspended }).eq('id', u.id);
    if (error) { toast('Failed to update user', 'error'); return; }
    toast(`${u.display_name} ${u.suspended ? 'unsuspended' : 'suspended'}`, 'success');
    await log(u.suspended ? 'unsuspend_user' : 'suspend_user', u.email);
    load();
  };

  const promote = async (u: Profile) => {
    const { error } = await supabase.from('profiles').update({ role: 'admin' }).eq('id', u.id);
    if (error) { toast('Failed to promote user', 'error'); return; }
    toast(`${u.display_name} promoted to admin`, 'success');
    await log('promote_admin', u.email);
    load();
  };

  const demote = async (u: Profile) => {
    if (u.id === currentUser?.id) { toast('Cannot demote yourself', 'warning'); return; }
    const { error } = await supabase.from('profiles').update({ role: 'user' }).eq('id', u.id);
    if (error) { toast('Failed to demote user', 'error'); return; }
    toast(`${u.display_name} demoted to user`, 'success');
    await log('demote_admin', u.email);
    load();
  };

  const saveEdit = async () => {
    if (!editUser) return;
    const { error } = await supabase.from('profiles').update({ display_name: editName }).eq('id', editUser.id);
    if (error) { toast('Failed to update', 'error'); return; }
    toast('User updated', 'success');
    await log('edit_user', editUser.email, { display_name: editName });
    setEditUser(null);
    load();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">User Management</h2>
        <p className="text-slate-400 text-sm">Search, edit, suspend, and manage admin roles</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="input-field pl-12"
        />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filtered.length === 0 ? (
        <EmptyState icon={<Mail className="w-12 h-12" />} title="No users found" />
      ) : (
        <div className="space-y-2">
          {filtered.map((u) => (
            <div key={u.id} className="glass-card p-4 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {u.display_name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white truncate">{u.display_name}</p>
                    {u.role === 'admin' && <span className="badge bg-neon-purple/20 text-neon-purple">Admin</span>}
                    {u.suspended && <span className="badge bg-neon-red/20 text-neon-red">Suspended</span>}
                  </div>
                  <p className="text-xs text-slate-500 truncate">{u.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => { setEditUser(u); setEditName(u.display_name); }} className="btn-ghost p-2" title="Edit">
                  <UserCog className="w-4 h-4" />
                </button>
                <button onClick={() => toggleSuspend(u)} className="btn-ghost p-2" title={u.suspended ? 'Unsuspend' : 'Suspend'}>
                  <Ban className={`w-4 h-4 ${u.suspended ? 'text-neon-green' : 'text-neon-amber'}`} />
                </button>
                {u.role === 'user' ? (
                  <button onClick={() => promote(u)} className="btn-ghost p-2" title="Promote to admin">
                    <Shield className="w-4 h-4 text-neon-purple" />
                  </button>
                ) : (
                  <button onClick={() => demote(u)} className="btn-ghost p-2" title="Demote to user">
                    <Shield className="w-4 h-4 text-slate-500" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!editUser} onClose={() => setEditUser(null)} title="Edit User">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
            <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="input-field" />
          </div>
          <button onClick={saveEdit} className="btn-primary w-full">Save Changes</button>
        </div>
      </Modal>
    </div>
  );
}
