import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState, useMemo } from 'react';
import { ChevronRight, ShoppingCart, Heart, Clock, Check, Zap, Shield, Award } from 'lucide-react';
import { useGame, useServiceOptions, useValidateCoupon } from '../lib/hooks';
import { calculatePrice, getEstimatedTime, formatPrice } from '../lib/pricing';
import { useAuth } from '../lib/auth';
import { useToast } from '../components/ui/Toast';
import { supabase } from '../lib/supabase';
import { LoadingSpinner } from '../components/ui/Skeleton';
import { getGameBrand } from '../lib/game-branding';
import type { Service } from '../types/database';

export function ServicePage() {
  const { slug, serviceSlug } = useParams();
  const { game, services, loading } = useGame(slug);
  const [service, setService] = useState<Service | null>(null);
  const { options, loading: optsLoading } = useServiceOptions(service?.id);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [notes, setNotes] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const { validate } = useValidateCoupon();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (services.length > 0 && serviceSlug) {
      const s = services.find((s) => s.slug === serviceSlug);
      if (s) {
        setService(s);
        const defaults: Record<string, string | boolean> = {};
        options.forEach((opt) => {
          if (opt.type === 'select' && opt.required && opt.choices?.choices?.length) {
            defaults[opt.key] = opt.choices.choices[0].value;
          }
          if (opt.type === 'checkbox') defaults[opt.key] = false;
        });
        setValues(defaults);
      }
    }
  }, [services, serviceSlug, options]);

  useEffect(() => {
    if (user && service) {
      supabase
        .from('wishlists')
        .select('id')
        .eq('user_id', user.id)
        .eq('service_id', service.id)
        .maybeSingle()
        .then(({ data }) => setWishlisted(!!data));
    }
  }, [user, service]);

  const price = useMemo(() => {
    if (!service) return null;
    return calculatePrice(service, options, values, discountPercent);
  }, [service, options, values, discountPercent]);

  if (loading || optsLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!game || !service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Service not found</h1>
        <Link to="/games" className="btn-primary">Back to Games</Link>
      </div>
    );
  }

  const updateValue = (key: string, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const applyCoupon = async () => {
    if (!couponCode) return;
    const coupon = await validate(couponCode);
    if (coupon) {
      setDiscountPercent(coupon.discount_percent);
      toast(`Coupon applied: ${coupon.discount_percent}% off!`, 'success');
    } else {
      setDiscountPercent(0);
      toast('Invalid or expired coupon code', 'error');
    }
  };

  const toggleWishlist = async () => {
    if (!user) { toast('Sign in to save favorites', 'info'); return; }
    if (wishlisted) {
      await supabase.from('wishlists').delete().eq('user_id', user.id).eq('service_id', service.id);
      setWishlisted(false);
      toast('Removed from wishlist', 'info');
    } else {
      await supabase.from('wishlists').insert({ user_id: user.id, service_id: service.id });
      setWishlisted(true);
      toast('Added to wishlist', 'success');
    }
  };

  const placeOrder = async () => {
    if (!user) { navigate('/signin'); return; }
    if (!price) return;

    const required = options.filter((o) => o.required);
    for (const opt of required) {
      if (!values[opt.key]) {
        toast(`Please select ${opt.label}`, 'warning');
        return;
      }
    }

    setPlacing(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          game_id: game.id,
          service_id: service.id,
          game_title: game.title,
          service_name: service.name,
          options: { ...values, notes },
          price: price.total,
          priority: (values['priority'] as string) ?? 'standard',
          express: values['priority'] === 'express',
          notes,
          eta: getEstimatedTime(values),
          coupon_code: couponCode || null,
        })
        .select()
        .single();

      if (error) throw error;

      await supabase.from('notifications').insert({
        user_id: user.id,
        type: 'order',
        title: 'Order Placed Successfully',
        body: `Your ${service.name} order for ${game.title} has been received.`,
        link: `/dashboard/orders/${data.id}`,
      });

      toast('Order placed successfully!', 'success');
      navigate(`/dashboard/orders/${data.id}`);
    } catch {
      toast('Failed to place order. Please try again.', 'error');
    } finally {
      setPlacing(false);
    }
  };

  const brand = getGameBrand(game);

  return (
    <div className="animate-fade-in">
      {/* Branded hero header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img src={game.image_url ?? ''} alt={game.title} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 to-transparent" />
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 20% 100%, ${brand.accent}20, transparent 60%)` }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-5 animate-fade-down">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/games" className="hover:text-white transition-colors">Games</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to={`/games/${game.slug}`} className="hover:text-white transition-colors">{game.title}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white font-medium">{service.name}</span>
          </div>
          <div className="flex items-start justify-between gap-4 animate-fade-up">
            <div>
              <div className="h-1.5 w-16 rounded-full mb-4" style={{ backgroundColor: brand.accent, boxShadow: `0 0 16px ${brand.accent}` }} />
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">{service.name}</h1>
              <p className="text-slate-300 max-w-xl">{service.description}</p>
              <div className="flex items-center gap-3 mt-4">
                {service.category && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider" style={{ backgroundColor: `${brand.accentRgb}20`, color: brand.accent }}>
                    {service.category}
                  </span>
                )}
                <span className="text-sm text-slate-400">Starting from ${service.base_price.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={toggleWishlist}
              className={`p-3 rounded-xl transition-all flex-shrink-0 ${wishlisted ? 'text-neon-red bg-neon-red/10 border border-neon-red/30' : 'text-slate-400 hover:text-white hover:bg-white/5 border border-white/10'}`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Options */}
          <div className="lg:col-span-2 space-y-6">

            {/* Options */}
            <div className="glass-card p-6 space-y-5">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Zap className="w-5 h-5" style={{ color: brand.accent }} />
                Configure Your Order
              </h2>
              {options.map((opt) => (
                <div key={opt.id}>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    {opt.label}
                    {opt.required && <span className="text-neon-red ml-1">*</span>}
                  </label>
                  {opt.type === 'select' && opt.choices?.choices && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {opt.choices.choices.map((choice) => (
                        <button
                          key={choice.value}
                          onClick={() => updateValue(opt.key, choice.value)}
                          className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                            values[opt.key] === choice.value
                              ? 'text-white'
                              : 'bg-ink-700/40 border-white/10 text-slate-300 hover:border-white/20 hover:bg-white/5'
                          }`}
                          style={values[opt.key] === choice.value ? { backgroundColor: `${brand.accentRgb}20`, borderColor: `${brand.accentRgb}50`, boxShadow: `0 0 16px ${brand.accent}30` } : {}}
                        >
                          <div className="flex items-center justify-between">
                            <span>{choice.label}</span>
                            {choice.price > 0 && (
                              <span className={`text-xs ${values[opt.key] === choice.value ? 'text-neon-cyan' : 'text-slate-500'}`}>
                                +${choice.price}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  {opt.type === 'checkbox' && opt.choices?.choices && (
                    <button
                      onClick={() => updateValue(opt.key, !values[opt.key])}
                      className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all border flex items-center gap-3 ${
                        values[opt.key]
                          ? 'bg-neon-blue/20 border-neon-blue/50 text-white'
                          : 'bg-ink-700/40 border-white/10 text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${values[opt.key] ? 'bg-neon-blue border-neon-blue' : 'border-slate-500'}`}>
                        {values[opt.key] && <Check className="w-3 h-3 text-white" />}
                      </div>
                      {opt.choices.choices[0]?.label}
                    </button>
                  )}
                  {opt.type === 'text' && (
                    <textarea
                      value={(values[opt.key] as string) ?? ''}
                      onChange={(e) => updateValue(opt.key, e.target.value)}
                      placeholder="Enter any special instructions..."
                      className="input-field min-h-[80px] resize-none"
                    />
                  )}
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Order Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional notes for your booster..."
                  className="input-field min-h-[80px] resize-none"
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[60px]" style={{ background: `${brand.accent}15` }} />
              <h2 className="text-lg font-semibold text-white mb-4 relative flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" style={{ color: brand.accent }} />
                Order Summary
              </h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Base Price</span>
                  <span className="text-white">{price ? formatPrice(price.basePrice) : '-'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Options</span>
                  <span className="text-white">{price ? formatPrice(price.optionPrices) : '-'}</span>
                </div>
                {price && price.priorityMultiplier > 1 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Priority</span>
                    <span className="text-neon-amber">+{Math.round((price.priorityMultiplier - 1) * 100)}%</span>
                  </div>
                )}
                {price && price.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Discount</span>
                    <span className="text-neon-green">-{formatPrice(price.discount)}</span>
                  </div>
                )}
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="font-semibold text-white">Total</span>
                  <span className="text-2xl font-display font-bold text-gradient">{price ? formatPrice(price.total) : '-'}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Coupon code"
                  className="input-field text-sm py-2"
                />
                <button onClick={applyCoupon} className="btn-secondary text-sm px-4 py-2">Apply</button>
              </div>

              {/* ETA */}
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-4 p-3 rounded-xl bg-ink-700/40">
                <Clock className="w-4 h-4 text-neon-blue" />
                Estimated delivery: <span className="text-white font-medium">{getEstimatedTime(values)}</span>
              </div>

              <button
                onClick={placeOrder}
                disabled={placing}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 hover:gap-3 hover:-translate-y-0.5 disabled:opacity-50"
                style={{ background: `linear-gradient(135deg, ${brand.accent}, ${brand.secondary})`, boxShadow: `0 4px 20px ${brand.accent}40` }}
              >
                {placing ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    {user ? 'Place Order' : 'Sign In to Order'}
                  </>
                )}
              </button>

              <div className="mt-4 space-y-2 relative">
                {[
                  { icon: Shield, label: 'Secure checkout' },
                  { icon: Award, label: 'Money-back guarantee' },
                  { icon: Clock, label: '24/7 support' },
                ].map((feature) => (
                  <div key={feature.label} className="flex items-center gap-2 text-xs text-slate-400">
                    <feature.icon className="w-3.5 h-3.5" style={{ color: brand.accent }} /> {feature.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
