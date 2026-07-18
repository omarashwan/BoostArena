import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Megaphone, Star, HelpCircle, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../components/ui/Toast';
import type { Faq, Testimonial, Announcement, Banner } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';

type Tab = 'faqs' | 'testimonials' | 'announcements' | 'banners';

export function AdminContent() {
  const [tab, setTab] = useState<Tab>('faqs');

  const tabs = [
    { key: 'faqs' as Tab, label: 'FAQs', icon: HelpCircle },
    { key: 'testimonials' as Tab, label: 'Testimonials', icon: Star },
    { key: 'announcements' as Tab, label: 'Announcements', icon: Megaphone },
    { key: 'banners' as Tab, label: 'Banners', icon: ImageIcon },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Content Management</h2>
        <p className="text-slate-400 text-sm">Manage FAQs, testimonials, announcements, and banners</p>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              tab === t.key ? 'bg-neon-blue/20 text-white glow-border' : 'bg-ink-700/40 text-slate-400 hover:text-white'
            }`}
          >
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'faqs' && <FaqsManager />}
      {tab === 'testimonials' && <TestimonialsManager />}
      {tab === 'announcements' && <AnnouncementsManager />}
      {tab === 'banners' && <BannersManager />}
    </div>
  );
}

function FaqsManager() {
  const { toast } = useToast();
  const [items, setItems] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState<Faq | null>(null);
  const [form, setForm] = useState({ question: '', answer: '', category: 'General' });

  const load = () => {
    supabase.from('faqs').select('*').order('sort_order').then(({ data, error }) => {
      if (!error && data) setItems(data as Faq[]);
      setLoading(false);
    });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (edit) {
      const { error } = await supabase.from('faqs').update({ ...form, sort_order: 0, active: true }).eq('id', edit.id);
      if (error) { toast('Failed to update FAQ', 'error'); return; }
      toast('FAQ updated', 'success');
    } else {
      const { error } = await supabase.from('faqs').insert({ ...form, sort_order: items.length, active: true });
      if (error) { toast('Failed to add FAQ', 'error'); return; }
      toast('FAQ added', 'success');
    }
    setShowForm(false);
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('faqs').delete().eq('id', id);
    toast('FAQ deleted', 'success');
    load();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEdit(null); setForm({ question: '', answer: '', category: 'General' }); setShowForm(true); }} className="btn-primary text-sm"><Plus className="w-4 h-4" /> Add FAQ</button>
      </div>
      {items.length === 0 ? <EmptyState icon={<HelpCircle className="w-12 h-12" />} title="No FAQs yet" /> : (
        <div className="space-y-2">
          {items.map((f) => (
            <div key={f.id} className="glass-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="badge bg-white/5 text-slate-400 mb-2">{f.category}</span>
                  <p className="font-medium text-white">{f.question}</p>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2">{f.answer}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => { setEdit(f); setForm({ question: f.question, answer: f.answer, category: f.category }); setShowForm(true); }} className="btn-ghost p-2"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => remove(f.id)} className="btn-ghost p-2 text-neon-red"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal open={showForm} onClose={() => setShowForm(false)} title={edit ? 'Edit FAQ' : 'Add FAQ'}>
        <form onSubmit={save} className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Question</label><input type="text" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} className="input-field" required /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Answer</label><textarea value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} className="input-field min-h-[100px] resize-none" required /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Category</label><input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" /></div>
          <button type="submit" className="btn-primary w-full">{edit ? 'Update' : 'Add'} FAQ</button>
        </form>
      </Modal>
    </div>
  );
}

function TestimonialsManager() {
  const { toast } = useToast();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState<Testimonial | null>(null);
  const [form, setForm] = useState({ author: '', role: '', avatar_url: '', rating: '5', body: '' });

  const load = () => {
    supabase.from('testimonials').select('*').order('sort_order').then(({ data, error }) => {
      if (!error && data) setItems(data as Testimonial[]);
      setLoading(false);
    });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, rating: parseInt(form.rating), sort_order: 0, active: true };
    if (edit) {
      const { error } = await supabase.from('testimonials').update(payload).eq('id', edit.id);
      if (error) { toast('Failed to update', 'error'); return; }
      toast('Testimonial updated', 'success');
    } else {
      const { error } = await supabase.from('testimonials').insert(payload);
      if (error) { toast('Failed to add', 'error'); return; }
      toast('Testimonial added', 'success');
    }
    setShowForm(false);
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('testimonials').delete().eq('id', id);
    toast('Deleted', 'success');
    load();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEdit(null); setForm({ author: '', role: '', avatar_url: '', rating: '5', body: '' }); setShowForm(true); }} className="btn-primary text-sm"><Plus className="w-4 h-4" /> Add Testimonial</button>
      </div>
      {items.length === 0 ? <EmptyState icon={<Star className="w-12 h-12" />} title="No testimonials yet" /> : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((t) => (
            <div key={t.id} className="glass-card p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-medium text-white">{t.author}</p>
                  {t.role && <p className="text-xs text-slate-500">{t.role}</p>}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setEdit(t); setForm({ author: t.author, role: t.role ?? '', avatar_url: t.avatar_url ?? '', rating: String(t.rating), body: t.body }); setShowForm(true); }} className="btn-ghost p-2"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => remove(t.id)} className="btn-ghost p-2 text-neon-red"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <p className="text-sm text-slate-400 line-clamp-3">{t.body}</p>
            </div>
          ))}
        </div>
      )}
      <Modal open={showForm} onClose={() => setShowForm(false)} title={edit ? 'Edit Testimonial' : 'Add Testimonial'}>
        <form onSubmit={save} className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Author</label><input type="text" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="input-field" required /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Role</label><input type="text" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Avatar URL</label><input type="url" value={form.avatar_url} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Rating</label><select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input-field"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Body</label><textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="input-field min-h-[100px] resize-none" required /></div>
          <button type="submit" className="btn-primary w-full">{edit ? 'Update' : 'Add'}</button>
        </form>
      </Modal>
    </div>
  );
}

function AnnouncementsManager() {
  const { toast } = useToast();
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState<Announcement | null>(null);
  const [form, setForm] = useState({ title: '', body: '' });

  const load = () => {
    supabase.from('announcements').select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
      if (!error && data) setItems(data as Announcement[]);
      setLoading(false);
    });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (edit) {
      const { error } = await supabase.from('announcements').update({ ...form, active: true }).eq('id', edit.id);
      if (error) { toast('Failed to update', 'error'); return; }
      toast('Updated', 'success');
    } else {
      const { error } = await supabase.from('announcements').insert({ ...form, active: true });
      if (error) { toast('Failed to add', 'error'); return; }
      toast('Announcement added', 'success');
    }
    setShowForm(false);
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('announcements').delete().eq('id', id);
    toast('Deleted', 'success');
    load();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEdit(null); setForm({ title: '', body: '' }); setShowForm(true); }} className="btn-primary text-sm"><Plus className="w-4 h-4" /> Add Announcement</button>
      </div>
      {items.length === 0 ? <EmptyState icon={<Megaphone className="w-12 h-12" />} title="No announcements yet" /> : (
        <div className="space-y-2">
          {items.map((a) => (
            <div key={a.id} className="glass-card p-4 flex items-start justify-between">
              <div>
                <p className="font-medium text-white">{a.title}</p>
                <p className="text-sm text-slate-400 mt-1 line-clamp-2">{a.body}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEdit(a); setForm({ title: a.title, body: a.body }); setShowForm(true); }} className="btn-ghost p-2"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => remove(a.id)} className="btn-ghost p-2 text-neon-red"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal open={showForm} onClose={() => setShowForm(false)} title={edit ? 'Edit Announcement' : 'Add Announcement'}>
        <form onSubmit={save} className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Title</label><input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Body</label><textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="input-field min-h-[100px] resize-none" required /></div>
          <button type="submit" className="btn-primary w-full">{edit ? 'Update' : 'Add'}</button>
        </form>
      </Modal>
    </div>
  );
}

function BannersManager() {
  const { toast } = useToast();
  const [items, setItems] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState<Banner | null>(null);
  const [form, setForm] = useState({ title: '', subtitle: '', image_url: '', link: '' });

  const load = () => {
    supabase.from('banners').select('*').order('sort_order').then(({ data, error }) => {
      if (!error && data) setItems(data as Banner[]);
      setLoading(false);
    });
  };
  useEffect(load, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (edit) {
      const { error } = await supabase.from('banners').update({ ...form, active: true }).eq('id', edit.id);
      if (error) { toast('Failed to update', 'error'); return; }
      toast('Updated', 'success');
    } else {
      const { error } = await supabase.from('banners').insert({ ...form, active: true, sort_order: 0 });
      if (error) { toast('Failed to add', 'error'); return; }
      toast('Banner added', 'success');
    }
    setShowForm(false);
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('banners').delete().eq('id', id);
    toast('Deleted', 'success');
    load();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button onClick={() => { setEdit(null); setForm({ title: '', subtitle: '', image_url: '', link: '' }); setShowForm(true); }} className="btn-primary text-sm"><Plus className="w-4 h-4" /> Add Banner</button>
      </div>
      {items.length === 0 ? <EmptyState icon={<ImageIcon className="w-12 h-12" />} title="No banners yet" /> : (
        <div className="space-y-2">
          {items.map((b) => (
            <div key={b.id} className="glass-card p-4 flex items-start justify-between">
              <div>
                <p className="font-medium text-white">{b.title}</p>
                {b.subtitle && <p className="text-sm text-slate-400">{b.subtitle}</p>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEdit(b); setForm({ title: b.title, subtitle: b.subtitle ?? '', image_url: b.image_url ?? '', link: b.link ?? '' }); setShowForm(true); }} className="btn-ghost p-2"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => remove(b.id)} className="btn-ghost p-2 text-neon-red"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal open={showForm} onClose={() => setShowForm(false)} title={edit ? 'Edit Banner' : 'Add Banner'}>
        <form onSubmit={save} className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Title</label><input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" required /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label><input type="text" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Image URL</label><input type="url" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Link</label><input type="text" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="/games" className="input-field" /></div>
          <button type="submit" className="btn-primary w-full">{edit ? 'Update' : 'Add'}</button>
        </form>
      </Modal>
    </div>
  );
}
