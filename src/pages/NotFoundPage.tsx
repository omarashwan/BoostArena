import { Link } from 'react-router-dom';
import { Home, Gamepad2 } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }} />

      <div className="text-center relative animate-fade-up">
        <div className="inline-flex w-20 h-20 rounded-3xl bg-gradient-to-br from-neon-blue to-neon-purple items-center justify-center mb-6 shadow-glow-blue hover:scale-110 transition-transform duration-300">
          <Gamepad2 className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-7xl font-display font-bold text-white mb-4" style={{ textShadow: '0 0 40px rgba(59,130,246,0.3)' }}>
          404
        </h1>
        <p className="text-xl text-slate-400 mb-8">This page got lost in the arena.</p>
        <Link to="/" className="btn-primary inline-flex">
          <Home className="w-5 h-5" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
