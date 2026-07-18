import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Mail, Twitter, Twitch, Youtube, Send, Shield, Clock, Award, ChevronRight } from 'lucide-react';
import { useToast } from '../ui/Toast';
import { supabase } from '../../lib/supabase';

export function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    try {
      await supabase.from('contact_messages').insert({
        name: 'Newsletter',
        email,
        subject: 'Newsletter Subscription',
        body: email,
      });
      toast('Subscribed to newsletter!', 'success');
      setEmail('');
    } catch {
      toast('Failed to subscribe. Try again.', 'error');
    } finally {
      setSubscribing(false);
    }
  };

  const trustItems = [
    { icon: Shield, label: 'Secure Payments' },
    { icon: Clock, label: '24/7 Support' },
    { icon: Award, label: 'Money-Back Guarantee' },
  ];

  return (
    <footer className="relative border-t border-white/10 mt-20 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Trust bar */}
      <div className="relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {trustItems.map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-sm text-slate-400">
                <div className="w-9 h-9 rounded-lg glass-card flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-neon-blue" />
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue via-neon-cyan to-neon-purple flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow-blue">
                  <Gamepad2 className="w-5 h-5 text-white" />
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple blur-md opacity-50 group-hover:opacity-80 transition-opacity -z-10" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Boost<span className="text-gradient">Arena</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-5 max-w-sm leading-relaxed">
              Professional boosting for elite players. Climb ranks, unlock rewards, and play like a pro with our verified boosters.
            </p>
            <div className="flex gap-3">
              {[Twitter, Twitch, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-neon-blue hover:border-neon-blue/30 hover:scale-110 transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Games */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Games</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Clash Royale', slug: 'clash-royale' },
                { label: 'EA Sports FC 26', slug: 'ea-sports-fc-26' },
                { label: 'Rainbow Six Siege', slug: 'rainbow-six-siege' },
              ].map((g) => (
                <li key={g.slug}>
                  <Link to={`/games/${g.slug}`} className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'FAQ', to: '/faq' },
                { label: 'Support', to: '/support' },
                { label: 'Contact', to: '/contact' },
                { label: 'Terms of Service', to: '/terms' },
                { label: 'Privacy Policy', to: '/privacy' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 group">
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-3">Get exclusive deals and updates.</p>
            <form onSubmit={subscribe} className="flex gap-2 mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="input-field text-sm py-2.5"
                required
              />
              <button type="submit" disabled={subscribing} className="btn-primary px-3.5 py-2.5">
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Mail className="w-4 h-4 text-neon-blue" /> support@boostarena.gg
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© 2026 BoostArena. All rights reserved.</p>
          <p className="text-xs text-slate-600 text-center md:text-right">BoostArena is not affiliated with or endorsed by any game publisher.</p>
        </div>
      </div>
    </footer>
  );
}
