import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Gamepad2 } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await resetPassword(email);
    if (error) {
      toast(error, 'error');
    } else {
      setSent(true);
      toast('Password reset link sent to your email', 'success');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-amber to-neon-red items-center justify-center mb-4">
            <Gamepad2 className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Forgot Password</h1>
          <p className="text-slate-400">We'll send you a reset link</p>
        </div>

        {sent ? (
          <div className="glass-card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-neon-green/20 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-neon-green" />
            </div>
            <p className="text-white mb-4">Check your email for a reset link.</p>
            <Link to="/signin" className="btn-secondary">Back to Sign In</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="input-field pl-11"
                  required
                />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (
                <>Send Reset Link <ArrowRight className="w-5 h-5" /></>
              )}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-slate-400 mt-6">
          <Link to="/signin" className="text-neon-blue hover:text-neon-cyan font-medium transition-colors">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
