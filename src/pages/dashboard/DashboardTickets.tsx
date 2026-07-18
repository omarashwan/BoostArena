import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LifeBuoy, Plus, MessageSquare, ChevronRight } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';
import { supabase } from '../../lib/supabase';
import type { SupportTicket } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Modal } from '../../components/ui/Modal';
import { Reveal } from '../../components/ui/Animations';

export function DashboardTickets() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('normal');
  const [body, setBody] = useState('');
  const [creating, setCreating] = useState(false);

  const load = () => {
    if (!user) return;
    supabase
      .from('support_tickets')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setTickets(data as SupportTicket[]);
        setLoading(false);
      });
  };

  useEffect(load, [user]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setCreating(true);
    try {
      const { data, error } = await supabase
        .from('support_tickets')
        .insert({ user_id: user.id, subject, priority, status: 'open' })
        .select()
        .single();
      if (error) throw error;
      await supabase.from('ticket_messages').insert({
        ticket_id: data.id,
        user_id: user.id,
        author_role: 'user',
        body,
      });
      toast('Ticket created!', 'success');
      setShowNew(false);
      setSubject(''); setBody(''); setPriority('normal');
      load();
    } catch {
      toast('Failed to create ticket', 'error');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">Support Tickets</h1>
          <p className="text-slate-400">Get help with your orders and account</p>
        </div>
        <button onClick={() => setShowNew(true)} className="btn-primary">
          <Plus className="w-5 h-5" /> New Ticket
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : tickets.length === 0 ? (
        <EmptyState
          icon={<LifeBuoy className="w-12 h-12" />}
          title="No support tickets"
          description="Need help? Create a ticket and our team will assist you."
          action={<button onClick={() => setShowNew(true)} className="btn-primary">Create Ticket</button>}
        />
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket, i) => (
            <Reveal key={ticket.id} delay={i * 0.05} animation="fade-up">
            <Link
              to={`/dashboard/tickets/${ticket.id}`}
              className="glass-card p-4 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-neon-blue" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white truncate">{ticket.subject}</p>
                  <p className="text-xs text-slate-500">{new Date(ticket.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={`badge capitalize ${
                  ticket.status === 'open' ? 'bg-neon-green/20 text-neon-green' :
                  ticket.status === 'pending' ? 'bg-neon-amber/20 text-neon-amber' :
                  ticket.status === 'resolved' ? 'bg-neon-blue/20 text-neon-blue' :
                  'bg-slate-500/20 text-slate-400'
                }`}>{ticket.status}</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      )}

      <Modal open={showNew} onClose={() => setShowNew(false)} title="New Support Ticket">
        <form onSubmit={create} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Briefly describe your issue" className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="input-field">
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Describe your issue..." className="input-field min-h-[120px] resize-none" required />
          </div>
          <button type="submit" disabled={creating} className="btn-primary w-full">
            {creating ? <LoadingSpinner size="sm" /> : 'Create Ticket'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
