import { useEffect, useState } from 'react';
import { DollarSign, ShoppingBag, Users, Clock, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { LoadingSpinner } from '../../components/ui/Skeleton';

interface Stats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalUsers: number;
  totalRevenue: number;
}

export function AdminHome() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [orders, pending, completed, users, revenueRes] = await Promise.all([
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('price').eq('status', 'completed'),
      ]);

      const revenue = (revenueRes.data ?? []).reduce((sum: number, o: any) => sum + Number(o.price), 0);

      setStats({
        totalOrders: orders.count ?? 0,
        pendingOrders: pending.count ?? 0,
        completedOrders: completed.count ?? 0,
        totalUsers: users.count ?? 0,
        totalRevenue: revenue,
      });

      const { data: recent } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      if (recent) setRecentOrders(recent as any[]);

      setLoading(false);
    })();
  }, []);

  if (loading) return <LoadingSpinner size="lg" />;

  const cards = [
    { label: 'Total Revenue', value: `$${stats!.totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'neon-green' },
    { label: 'Total Orders', value: stats!.totalOrders, icon: ShoppingBag, color: 'neon-blue' },
    { label: 'Pending Orders', value: stats!.pendingOrders, icon: Clock, color: 'neon-amber' },
    { label: 'Completed', value: stats!.completedOrders, icon: CheckCircle2, color: 'neon-cyan' },
    { label: 'Total Users', value: stats!.totalUsers, icon: Users, color: 'neon-purple' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-semibold text-white">Overview</h2>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <div key={i} className="glass-card p-5">
            <card.icon className={`w-6 h-6 mb-3 text-${card.color}`} />
            <div className="text-2xl font-display font-bold text-white">{card.value}</div>
            <div className="text-xs text-slate-400">{card.label}</div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Orders</h3>
        {recentOrders.length === 0 ? (
          <p className="text-slate-400 text-sm">No orders yet.</p>
        ) : (
          <div className="space-y-2">
            {recentOrders.map((order) => (
              <div key={order.id} className="glass-card p-4 flex items-center justify-between">
                <div>
                  <span className="font-medium text-white">{order.service_name}</span>
                  <span className="text-xs text-slate-500 ml-2">· {order.game_title}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge capitalize ${
                    order.status === 'completed' ? 'bg-neon-green/20 text-neon-green' :
                    order.status === 'pending' ? 'bg-neon-amber/20 text-neon-amber' :
                    order.status === 'active' ? 'bg-neon-blue/20 text-neon-blue' :
                    'bg-neon-red/20 text-neon-red'
                  }`}>{order.status}</span>
                  <span className="text-sm font-bold text-white">${order.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
