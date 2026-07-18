import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Wrench, Eye, EyeOff, Filter } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';
import type { Service, Game } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';

export function AdminServices() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editService, setEditService] = useState<Service | null>(null);
  const [filterGame, setFilterGame] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', slug: '', description: '', category: '', base_price: '0', game_id: '' });

  const load = () => {
    (async () => {
      const { data: g } = await supabase.from('games').select('*').order('sort_order');
      if (g) setGames(g as Game[]);
      const { data: s } = await supabase.from('services').select('*').order('created_at', { ascending: false });
      if (s) setServices(s as Service[]);
      setLoading(false);
    })();
  };

  useEffect(load, []);

  const log = async (action: string, target: string) => {
    if (!user) return;
    await supabase.from('activity_logs').insert({ actor_id: user.id, actor_email: user.email, action, target });
  };

  const openNew = () => {
    setEditService(null);
    setForm({ name: '', slug: '', description: '', category: '', base_price: '0', game_id: games[0]?.id ?? '' });
    setShowForm(true);
  };

  const openEdit = (s: Service) => {
    setEditService(s);
    setForm({ name: s.name, slug: s.slug, description: s.description ?? '', category: s.category ?? '', base_price: String(s.base_price), game_id: s.game_id });
    setShowForm(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, base_price: parseFloat(form.base_price), sort_order: 0, active: true };
    if (editService) {
      const { error } = await supabase.from('services').update(payload).eq('id', editService.id);
      if (error) { toast('Failed to update service', 'error'); return; }
      toast('Service updated', 'success');
      await log('edit_service', form.name);
    } else {
      const { error } = await supabase.from('services').insert(payload);
      if (error) { toast('Failed to add service', 'error'); return; }
      toast('Service added', 'success');
      await log('add_service', form.name);
    }
    setShowForm(false);
    load();
  };

  const remove = async (s: Service) => {
    if (!confirm(`Delete ${s.name}?`)) return;
    const { error } = await supabase.from('services').delete().eq('id', s.id);
    if (error) { toast('Failed to delete service', 'error'); return; }
    toast('Service deleted', 'success');
    await log('delete_service', s.name);
    load();
  };

  const toggleActive = async (s: Service) => {
    const { error } = await supabase.from('services').update({ active: !s.active }).eq('id', s.id);
    if (error) { toast('Failed to update', 'error'); return; }
    toast(`${s.name} ${s.active ? 'disabled' : 'enabled'}`, 'success');
    load();
  };

  const gameMap = (id: string) => games.find((g) => g.id === id);
  const gameName = (id: string) => gameMap(id)?.title ?? 'Unknown';

  const filtered = services.filter((s) => {
    if (filterGame !== 'all' && s.game_id !== filterGame) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.category?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Services</h2>
          <p className="text-slate-400 text-sm">Manage boosting services, pricing, and visibility</p>
        </div>
        <button onClick={openNew} className="btn-primary"><Plus className="w-5 h-5" /> Add Service</button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
            className="input-field"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
          <select
            value={filterGame}
            onChange={(e) => setFilterGame(e.target.value)}
            className="input-field pl-11 min-w-[180px]"
          >
            <option value="all">All Games</option>
            {games.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filtered.length === 0 ? (
        <EmptyState icon={<Wrench className="w-12 h-12" />} title="No services found" />
      ) : (
        <div className="space-y-2">
          {filtered.map((s) => {
            const game = gameMap(s.game_id);
            return (
              <div key={s.id} className="glass-card p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {game?.image_url && (
                    <img src={game.image_url} alt={game.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-white">{s.name}</span>
                      {s.category && <span className="badge bg-white/5 text-slate-400">{s.category}</span>}
                      {!s.active && <span className="badge bg-slate-500/20 text-slate-400">Disabled</span>}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{gameName(s.game_id)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm font-bold text-white">${s.base_price.toFixed(2)}</span>
                  <button onClick={() => toggleActive(s)} className="btn-ghost p-2" title={s.active ? 'Disable' : 'Enable'}>
                    {s.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button onClick={() => openEdit(s)} className="btn-ghost p-2" title="Edit"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => remove(s)} className="btn-ghost p-2 text-neon-red" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={showForm} onClose={() => setShowForm(false)} title={editService ? 'Edit Service' : 'Add Service'} size="lg">
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Game</label>
            <select value={form.game_id} onChange={(e) => setForm({ ...form, game_id: e.target.value })} className="input-field" required>
              <option value="">Select a game</option>
              {games.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Service Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Slug</label>
            <input type="text" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Ranked, Trophies, Coaching" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Base Price ($)</label>
            <input type="number" step="0.01" min="0" value={form.base_price} onChange={(e) => setForm({ ...form, base_price: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[80px] resize-none" />
          </div>
          <button type="submit" className="btn-primary w-full">{editService ? 'Update' : 'Add'} Service</button>
        </form>
      </Modal>
    </div>
  );
}
