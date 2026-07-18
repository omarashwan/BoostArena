import { useEffect, useState } from 'react';
import { Mail, Check, Trash2, Reply } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../components/ui/Toast';
import type { ContactMessage } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';

export function AdminMessages() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = () => {
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).then(({ data, error }) => {
      if (!error && data) setMessages(data as ContactMessage[]);
      setLoading(false);
    });
  };
  useEffect(load, []);

  const markHandled = async (m: ContactMessage) => {
    await supabase.from('contact_messages').update({ handled: true }).eq('id', m.id);
    toast('Marked as handled', 'success');
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('contact_messages').delete().eq('id', id);
    toast('Message deleted', 'success');
    load();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Contact Messages</h2>
        <p className="text-slate-400 text-sm">Messages from the contact form</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : messages.length === 0 ? (
        <EmptyState icon={<Mail className="w-12 h-12" />} title="No messages yet" />
      ) : (
        <div className="space-y-2">
          {messages.map((m) => (
            <div key={m.id} className={`glass-card p-4 ${m.handled ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-white">{m.name}</span>
                    {!m.handled && <span className="badge bg-neon-amber/20 text-neon-amber">New</span>}
                  </div>
                  <p className="text-xs text-slate-500">{m.email}</p>
                  {m.subject && <p className="text-sm text-slate-300 mt-1">{m.subject}</p>}
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2">{m.body}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => setSelected(m)} className="btn-ghost p-2" title="View"><Reply className="w-4 h-4" /></button>
                  {!m.handled && <button onClick={() => markHandled(m)} className="btn-ghost p-2" title="Mark handled"><Check className="w-4 h-4 text-neon-green" /></button>}
                  <button onClick={() => remove(m.id)} className="btn-ghost p-2 text-neon-red" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Message Details" size="lg">
        {selected && (
          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500">From</p>
              <p className="text-white font-medium">{selected.name} · {selected.email}</p>
            </div>
            {selected.subject && <div><p className="text-xs text-slate-500">Subject</p><p className="text-white">{selected.subject}</p></div>}
            <div>
              <p className="text-xs text-slate-500 mb-1">Message</p>
              <p className="text-slate-300 text-sm leading-relaxed">{selected.body}</p>
            </div>
            <a href={`mailto:${selected.email}?subject=Re: ${selected.subject ?? 'Your message'}`} className="btn-primary w-full">
              <Reply className="w-5 h-5" /> Reply via Email
            </a>
          </div>
        )}
      </Modal>
    </div>
  );
}
