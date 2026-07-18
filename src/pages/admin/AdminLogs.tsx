import { useEffect, useState } from 'react';
import { History } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { ActivityLog } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';

export function AdminLogs() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(({ data, error }) => {
        if (!error && data) setLogs(data as ActivityLog[]);
        setLoading(false);
      });
  }, []);

  const actionColors: Record<string, string> = {
    add: 'text-neon-green',
    edit: 'text-neon-blue',
    delete: 'text-neon-red',
    suspend: 'text-neon-amber',
    promote: 'text-neon-purple',
  };

  const getColor = (action: string) => {
    const key = Object.keys(actionColors).find((k) => action.includes(k));
    return key ? actionColors[key] : 'text-slate-400';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Activity Logs</h2>
        <p className="text-slate-400 text-sm">Audit trail of admin actions</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : logs.length === 0 ? (
        <EmptyState icon={<History className="w-12 h-12" />} title="No activity yet" />
      ) : (
        <div className="space-y-2">
          {logs.map((log) => (
            <div key={log.id} className="glass-card p-3 flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${getColor(log.action).replace('text', 'bg')}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-sm font-medium ${getColor(log.action)}`}>{log.action.replace(/_/g, ' ')}</span>
                  {log.target && <span className="text-sm text-slate-400">· {log.target}</span>}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {log.actor_email ?? 'System'} · {new Date(log.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
