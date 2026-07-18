import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Gamepad2, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';
import type { Game } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';

export function AdminGames() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editGame, setEditGame] = useState<Game | null>(null);
  const [form, setForm] = useState({ title: '', slug: '', description: '', image_url: '', accent_color: '#3b82f6' });

  const load = () => {
    supabase.from('games').select('*').order('sort_order').then(({ data, error }) => {
      if (!error && data) setGames(data as Game[]);
      setLoading(false);
    });
  };

  useEffect(load, []);

  const log = async (action: string, target: string) => {
    if (!user) return;
    await supabase.from('activity_logs').insert({ actor_id: user.id, actor_email: user.email, action, target });
  };

  const openNew = () => {
    setEditGame(null);
    setForm({ title: '', slug: '', description: '', image_url: '', accent_color: '#3b82f6' });
    setShowForm(true);
  };

  const openEdit = (g: Game) => {
    setEditGame(g);
    setForm({ title: g.title, slug: g.slug, description: g.description ?? '', image_url: g.image_url ?? '', accent_color: g.accent_color });
    setShowForm(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editGame) {
      const { error } = await supabase.from('games').update(form).eq('id', editGame.id);
      if (error) { toast('Failed to update game', 'error'); return; }
      toast('Game updated', 'success');
      await log('edit_game', form.title);
    } else {
      const { error } = await supabase.from('games').insert({ ...form, sort_order: games.length, active: true });
      if (error) { toast('Failed to add game', 'error'); return; }
      toast('Game added', 'success');
      await log('add_game', form.title);
    }
    setShowForm(false);
    load();
  };

  const remove = async (g: Game) => {
    if (!confirm(`Delete ${g.title}? This will also delete all its services.`)) return;
    const { error } = await supabase.from('games').delete().eq('id', g.id);
    if (error) { toast('Failed to delete game', 'error'); return; }
    toast('Game deleted', 'success');
    await log('delete_game', g.title);
    load();
  };

  const toggleActive = async (g: Game) => {
    const { error } = await supabase.from('games').update({ active: !g.active }).eq('id', g.id);
    if (error) { toast('Failed to update', 'error'); return; }
    toast(`${g.title} ${g.active ? 'hidden' : 'visible'}`, 'success');
    load();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Games</h2>
          <p className="text-slate-400 text-sm">Manage your game catalog — add, edit, remove, and set images</p>
        </div>
        <button onClick={openNew} className="btn-primary"><Plus className="w-5 h-5" /> Add Game</button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : games.length === 0 ? (
        <EmptyState icon={<Gamepad2 className="w-12 h-12" />} title="No games yet" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((g) => (
            <div key={g.id} className="glass-card p-4">
              {g.image_url ? (
                <img src={g.image_url} alt={g.title} className="w-full h-32 object-cover rounded-xl mb-3" />
              ) : (
                <div className="w-full h-32 rounded-xl mb-3 bg-ink-600/40 flex items-center justify-center">
                  <Gamepad2 className="w-8 h-8 text-slate-600" />
                </div>
              )}
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">{g.title}</h3>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: g.accent_color }} />
                  {g.active ? (
                    <span className="badge bg-neon-green/20 text-neon-green">Visible</span>
                  ) : (
                    <span className="badge bg-slate-500/20 text-slate-400">Hidden</span>
                  )}
                </div>
              </div>
              <p className="text-xs text-slate-400 mb-3 line-clamp-2">{g.description}</p>
              <div className="flex gap-1">
                <button onClick={() => openEdit(g)} className="btn-ghost p-2" title="Edit"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => toggleActive(g)} className="btn-ghost p-2" title={g.active ? 'Hide' : 'Show'}>
                  {g.active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button onClick={() => remove(g)} className="btn-ghost p-2 text-neon-red" title="Delete"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={showForm} onClose={() => setShowForm(false)} title={editGame ? 'Edit Game' : 'Add Game'} size="lg">
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Slug</label>
            <input type="text" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })} placeholder="clash-royale" className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[80px] resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Image URL</label>
            <input type="url" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://images.pexels.com/..." className="input-field" />
            {form.image_url && (
              <div className="mt-2 rounded-xl overflow-hidden border border-white/10">
                <img src={form.image_url} alt="Preview" className="w-full h-40 object-cover" />
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Accent Color</label>
            <input type="color" value={form.accent_color} onChange={(e) => setForm({ ...form, accent_color: e.target.value })} className="w-full h-12 rounded-xl bg-ink-700 border border-white/10 cursor-pointer" />
          </div>
          <button type="submit" className="btn-primary w-full">{editGame ? 'Update' : 'Add'} Game</button>
        </form>
      </Modal>
    </div>
  );
}
