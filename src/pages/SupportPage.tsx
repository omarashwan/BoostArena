import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LifeBuoy, Send, MessageSquare, Mail, Clock } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { useToast } from '../components/ui/Toast';
import { supabase } from '../lib/supabase';

export function SupportPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('normal');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast('Please sign in to create a support ticket', 'info');
      navigate('/signin');
      return;
    }
    setLoading(true);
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
      toast('Support ticket created!', 'success');
      navigate('/dashboard/tickets');
    } catch {
      toast('Failed to create ticket', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex w-14 h-14 rounded-2xl bg-neon-green/20 items-center justify-center mb-4">
          <LifeBuoy className="w-7 h-7 text-neon-green" />
        </div>
        <h1 className="text-4xl font-display font-bold text-white mb-3">Support Center</h1>
        <p className="text-slate-400">We're here to help. Create a ticket or reach out directly.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          { icon: MessageSquare, title: 'Live Chat', desc: 'Average response: 2 min', color: 'neon-blue' },
          { icon: Mail, title: 'Email Us', desc: 'support@boostarena.gg', color: 'neon-cyan' },
          { icon: Clock, title: '24/7 Available', desc: 'We never sleep', color: 'neon-purple' },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 text-center">
            <item.icon className={`w-8 h-8 mx-auto mb-3 text-${item.color}`} />
            <h3 className="font-semibold text-white mb-1">{item.title}</h3>
            <p className="text-sm text-slate-400">{item.desc}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-white">Create a Support Ticket</h2>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Briefly describe your issue"
            className="input-field"
            required
          />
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
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Describe your issue in detail..."
            className="input-field min-h-[120px] resize-none"
            required
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (
            <>Submit Ticket <Send className="w-5 h-5" /></>
          )}
        </button>
        {!user && (
          <p className="text-center text-sm text-slate-400">
            <Link to="/signin" className="text-neon-blue hover:text-neon-cyan">Sign in</Link> to create a ticket
          </p>
        )}
      </form>
    </div>
  );
}
