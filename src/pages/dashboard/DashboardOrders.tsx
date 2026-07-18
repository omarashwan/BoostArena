import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { supabase } from '../../lib/supabase';
import type { Order, OrderStatus } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Reveal } from '../../components/ui/Animations';

export function DashboardOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  useEffect(() => {
    if (!user) return;
    supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setOrders(data as Order[]);
        setLoading(false);
      });
  }, [user]);

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const filters: ('all' | OrderStatus)[] = ['all', 'pending', 'active', 'completed', 'cancelled'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-white mb-1">My Orders</h1>
        <p className="text-slate-400">Track and manage your boosting orders</p>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all whitespace-nowrap ${
              filter === f ? 'bg-neon-blue/20 text-white glow-border' : 'bg-ink-700/40 text-slate-400 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="w-12 h-12" />}
          title="No orders found"
          description={filter === 'all' ? "You haven't placed any orders yet." : `No ${filter} orders.`}
          action={<Link to="/games" className="btn-primary">Browse Games</Link>}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((order, i) => (
            <Reveal key={order.id} delay={i * 0.05} animation="fade-up">
            <Link
              to={`/dashboard/orders/${order.id}`}
              className="glass-card p-5 flex items-center justify-between group"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-white">{order.service_name}</span>
                  <span className="text-xs text-slate-500">· {order.game_title}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{new Date(order.created_at).toLocaleDateString()}</span>
                  <span className="capitalize">· {order.priority}</span>
                  {order.eta && <span>· ETA: {order.eta}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <StatusBadge status={order.status} />
                <span className="text-sm font-bold text-white">${order.price.toFixed(2)}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: Order['status'] }) {
  const styles = {
    pending: 'bg-neon-amber/20 text-neon-amber',
    active: 'bg-neon-blue/20 text-neon-blue',
    completed: 'bg-neon-green/20 text-neon-green',
    cancelled: 'bg-neon-red/20 text-neon-red',
  };
  return <span className={`badge ${styles[status]} capitalize`}>{status}</span>;
}
