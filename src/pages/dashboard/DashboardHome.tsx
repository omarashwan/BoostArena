import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle2, XCircle, ArrowRight, TrendingUp, Zap, Trophy } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { supabase } from '../../lib/supabase';
import type { Order } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Reveal, Counter } from '../../components/ui/Animations';

export function DashboardHome() {
  const { user, profile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5)
      .then(({ data, error }) => {
        if (!error && data) setOrders(data as Order[]);
        setLoading(false);
      });
  }, [user]);

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'neon-blue', glow: 'shadow-glow-blue', bg: 'bg-neon-blue/10' },
    { label: 'Active', value: orders.filter((o) => o.status === 'active' || o.status === 'pending').length, icon: Clock, color: 'neon-amber', glow: 'shadow-glow-amber', bg: 'bg-neon-amber/10' },
    { label: 'Completed', value: orders.filter((o) => o.status === 'completed').length, icon: CheckCircle2, color: 'neon-green', glow: 'shadow-glow-green', bg: 'bg-neon-green/10' },
    { label: 'Cancelled', value: orders.filter((o) => o.status === 'cancelled').length, icon: XCircle, color: 'neon-red', glow: 'shadow-glow-red', bg: 'bg-neon-red/10' },
  ];

  const totalSpent = orders.reduce((sum, o) => sum + o.price, 0);
  const avgOrder = orders.length > 0 ? totalSpent / orders.length : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="relative overflow-hidden glass-card p-6 sm:p-8">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-neon-blue/15 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-3">
            <Zap className="w-3.5 h-3.5 text-neon-cyan" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">
            Welcome back, <span className="text-gradient">{profile?.display_name ?? 'Player'}</span>
          </h1>
          <p className="text-slate-400">Here's your account overview at a glance</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Reveal key={i} delay={i * 0.08} animation="scale-in">
            <div className={`glass-card p-5 group relative overflow-hidden`}>
              <div className={`absolute -top-12 -right-12 w-32 h-32 ${stat.bg} rounded-full blur-[50px] opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                </div>
                <div className="text-3xl font-display font-bold text-white mb-1">
                  <Counter value={stat.value} duration={1200} />
                </div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Reveal animation="fade-up">
          <div className="glass-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-neon-blue" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Total Spent</div>
              <div className="text-2xl font-display font-bold text-white">${totalSpent.toFixed(2)}</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} animation="fade-up">
          <div className="glass-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-neon-purple" />
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Avg Order Value</div>
              <div className="text-2xl font-display font-bold text-white">${avgOrder.toFixed(2)}</div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-neon-blue" />
            Recent Orders
          </h2>
          <Link to="/dashboard/orders" className="text-sm text-neon-blue hover:text-neon-cyan flex items-center gap-1 transition-colors">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-12 h-12" />}
            title="No orders yet"
            description="Browse our games and place your first order to see it here."
            action={<Link to="/games" className="btn-primary">Browse Games</Link>}
          />
        ) : (
          <div className="space-y-3">
            {orders.map((order, i) => (
              <Reveal key={order.id} delay={i * 0.05} animation="fade-up">
                <Link
                  to={`/dashboard/orders/${order.id}`}
                  className="glass-card p-4 flex items-center justify-between group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-white group-hover:text-neon-blue transition-colors">{order.service_name}</span>
                      <span className="text-xs text-slate-500">· {order.game_title}</span>
                    </div>
                    <p className="text-xs text-slate-500">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <StatusBadge status={order.status} />
                    <span className="text-sm font-bold text-white">${order.price.toFixed(2)}</span>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-neon-blue group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Order['status'] }) {
  const styles = {
    pending: 'bg-neon-amber/15 text-neon-amber border-neon-amber/30',
    active: 'bg-neon-blue/15 text-neon-blue border-neon-blue/30',
    completed: 'bg-neon-green/15 text-neon-green border-neon-green/30',
    cancelled: 'bg-neon-red/15 text-neon-red border-neon-red/30',
  };
  return <span className={`badge border ${styles[status]} capitalize`}>{status}</span>;
}
