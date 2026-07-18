import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { supabase } from '../../lib/supabase';
import type { Notification } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Reveal } from '../../components/ui/Animations';

export function DashboardNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setNotifications(data as Notification[]);
        setLoading(false);
      });
  }, [user]);

  const markAllRead = async () => {
    if (!user) return;
    await supabase.from('notifications').update({ read: true }).eq('user_id', user.id).eq('read', false);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const remove = async (id: string) => {
    await supabase.from('notifications').delete().eq('id', id);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Notifications {unreadCount > 0 && <span className="text-sm text-neon-blue">({unreadCount} new)</span>}
          </h1>
          <p className="text-slate-400">Stay updated on your orders and account</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary text-sm">
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : notifications.length === 0 ? (
        <EmptyState icon={<Bell className="w-12 h-12" />} title="No notifications" description="You're all caught up!" />
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.05} animation="fade-up">
            <div
              className={`glass-card p-4 flex items-start gap-3 ${!n.read ? 'border-neon-blue/30' : ''}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${!n.read ? 'bg-neon-blue/20' : 'bg-ink-600/40'}`}>
                <Bell className={`w-5 h-5 ${!n.read ? 'text-neon-blue' : 'text-slate-500'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-white">{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-neon-blue flex-shrink-0" />}
                </div>
                {n.body && <p className="text-sm text-slate-400 mt-1">{n.body}</p>}
                <p className="text-xs text-slate-500 mt-1">{new Date(n.created_at).toLocaleString()}</p>
                {n.link && (
                  <Link to={n.link} className="text-xs text-neon-blue hover:text-neon-cyan mt-1 inline-block">
                    View details →
                  </Link>
                )}
              </div>
              <button onClick={() => remove(n.id)} className="text-slate-500 hover:text-neon-red transition-colors flex-shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
