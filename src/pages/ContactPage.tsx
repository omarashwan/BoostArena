import { useState } from 'react';
import { Mail, Send, MapPin, MessageSquare } from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { supabase } from '../lib/supabase';

export function ContactPage() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from('contact_messages').insert({ name, email, subject, body });
      if (error) throw error;
      toast("Message sent! We'll get back to you soon.", 'success');
      setName(''); setEmail(''); setSubject(''); setBody('');
    } catch {
      toast('Failed to send message. Try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-display font-bold text-white mb-3">Get In Touch</h1>
        <p className="text-slate-400">Have a question? We'd love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: Mail, title: 'Email', value: 'support@boostarena.gg' },
          { icon: MessageSquare, title: 'Live Chat', value: 'Available 24/7' },
          { icon: MapPin, title: 'Location', value: 'Remote - Worldwide' },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 text-center">
            <item.icon className="w-8 h-8 mx-auto mb-3 text-neon-blue" />
            <h3 className="font-semibold text-white mb-1">{item.title}</h3>
            <p className="text-sm text-slate-400">{item.value}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4 max-w-2xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="input-field" required />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's this about?" className="input-field" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
          <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Your message..." className="input-field min-h-[120px] resize-none" required />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (
            <>Send Message <Send className="w-5 h-5" /></>
          )}
        </button>
      </form>
    </div>
  );
}
