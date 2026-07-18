import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, Loader, Package, User, MessageSquare } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { supabase } from '../../lib/supabase';
import type { Order } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';

export function OrderTrackingPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !id) return;
    supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error && data) setOrder(data as Order);
        setLoading(false);
      });
  }, [user, id]);

  if (loading) return <LoadingSpinner size="lg" />;

  if (!order) {
    return (
      <EmptyState
        icon={<Package className="w-12 h-12" />}
        title="Order not found"
        action={<Link to="/dashboard/orders" className="btn-primary">Back to Orders</Link>}
      />
    );
  }

  const steps = [
    { key: 'pending', label: 'Order Placed', icon: Package },
    { key: 'active', label: 'In Progress', icon: Loader },
    { key: 'completed', label: 'Completed', icon: CheckCircle2 },
  ];

  const currentStep = order.status === 'cancelled' ? -1 : steps.findIndex((s) => s.key === order.status);

  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={() => navigate('/dashboard/orders')} className="btn-ghost -ml-2">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">{order.service_name}</h1>
          <p className="text-slate-400">Order #{order.id.slice(0, 8)} · {order.game_title}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-display font-bold text-gradient">${order.price.toFixed(2)}</div>
          <p className="text-xs text-slate-500">{new Date(order.created_at).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Progress */}
      {order.status !== 'cancelled' ? (
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, i) => (
              <div key={step.key} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    i <= currentStep ? 'bg-neon-blue/20 text-neon-blue glow-blue' : 'bg-ink-600/40 text-slate-500'
                  }`}>
                    <step.icon className={`w-6 h-6 ${i === currentStep && order.status === 'active' ? 'animate-spin' : ''}`} />
                  </div>
                  <span className={`text-xs font-medium ${i <= currentStep ? 'text-white' : 'text-slate-500'}`}>{step.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-all ${i < currentStep ? 'bg-neon-blue' : 'bg-ink-500'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="glass-card p-6 text-center border-neon-red/20">
          <XCircle className="w-12 h-12 mx-auto mb-3 text-neon-red" />
          <p className="text-lg font-semibold text-white">Order Cancelled</p>
        </div>
      )}

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-card p-6 space-y-3">
          <h3 className="font-semibold text-white mb-2">Order Details</h3>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Service</span><span className="text-white">{order.service_name}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Game</span><span className="text-white">{order.game_title}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Priority</span><span className="text-white capitalize">{order.priority}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Express</span><span className="text-white">{order.express ? 'Yes' : 'No'}</span></div>
          {order.eta && <div className="flex justify-between text-sm"><span className="text-slate-400">ETA</span><span className="text-white">{order.eta}</span></div>}
          {order.coupon_code && <div className="flex justify-between text-sm"><span className="text-slate-400">Coupon</span><span className="text-neon-green">{order.coupon_code}</span></div>}
        </div>

        <div className="glass-card p-6 space-y-3">
          <h3 className="font-semibold text-white mb-2">Options</h3>
          {Object.entries(order.options as Record<string, string | boolean>).filter(([k]) => k !== 'notes').map(([key, value]) => (
            <div key={key} className="flex justify-between text-sm">
              <span className="text-slate-400 capitalize">{key.replace(/_/g, ' ')}</span>
              <span className="text-white">{typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value)}</span>
            </div>
          ))}
          {order.notes && (
            <div className="pt-2 border-t border-white/10">
              <span className="text-sm text-slate-400">Notes</span>
              <p className="text-sm text-white mt-1">{order.notes}</p>
            </div>
          )}
        </div>
      </div>

      {order.assigned_booster && (
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Assigned Booster</p>
            <p className="font-semibold text-white">{order.assigned_booster}</p>
          </div>
        </div>
      )}

      <Link to="/dashboard/tickets" className="btn-secondary">
        <MessageSquare className="w-5 h-5" /> Contact Support
      </Link>
    </div>
  );
}
