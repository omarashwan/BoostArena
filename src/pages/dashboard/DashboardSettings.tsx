import { useState } from 'react';
import { Lock, Eye, EyeOff, Key } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { useToast } from '../../components/ui/Toast';
import { LoadingSpinner } from '../../components/ui/Skeleton';

export function DashboardSettings() {
  const { updatePassword } = useAuth();
  const { toast } = useToast();
  const [, setCurrent] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirm) {
      toast('New passwords do not match', 'error');
      return;
    }
    if (newPassword.length < 6) {
      toast('Password must be at least 6 characters', 'warning');
      return;
    }
    setSaving(true);
    const { error } = await updatePassword(newPassword);
    if (error) {
      toast(error, 'error');
    } else {
      toast('Password changed successfully', 'success');
      setCurrent(''); setNewPassword(''); setConfirm('');
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-white mb-1">Account Settings</h1>
        <p className="text-slate-400">Manage your security settings</p>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Key className="w-5 h-5 text-neon-blue" /> Change Password
        </h2>
        <form onSubmit={handleChange} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type={show ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-11 pr-11"
                required
              />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type={show ? 'text' : 'password'}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-11"
                required
              />
            </div>
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <LoadingSpinner size="sm" /> : 'Update Password'}
          </button>
        </form>
      </div>

      <div className="glass-card p-6 border-neon-red/20">
        <h2 className="text-lg font-semibold text-white mb-2">Account Info</h2>
        <p className="text-sm text-slate-400 mb-4">Your account is secured with industry-standard encryption. Sessions expire automatically for security.</p>
        <div className="flex items-center gap-2 text-sm text-neon-green">
          <Lock className="w-4 h-4" /> Account secured
        </div>
      </div>
    </div>
  );
}
