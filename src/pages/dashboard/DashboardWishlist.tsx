import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { supabase } from '../../lib/supabase';
import type { Service, Game } from '../../types/database';
import { LoadingSpinner, EmptyState } from '../../components/ui/Skeleton';
import { Reveal } from '../../components/ui/Animations';

interface WishlistRow {
  id: string;
  service_id: string;
  service: Service;
}

export function DashboardWishlist() {
  const { user } = useAuth();
  const [items, setItems] = useState<WishlistRow[]>([]);
  const [games, setGames] = useState<Record<string, Game>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('wishlists')
        .select('id, service_id, service:services(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (data) setItems(data as unknown as WishlistRow[]);

      const { data: g } = await supabase.from('games').select('*');
      if (g) {
        const map: Record<string, Game> = {};
        (g as Game[]).forEach((game) => { map[game.id] = game; });
        setGames(map);
      }
      setLoading(false);
    })();
  }, [user]);

  const remove = async (id: string) => {
    await supabase.from('wishlists').delete().eq('id', id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-white mb-1">Wishlist</h1>
        <p className="text-slate-400">Your favorite boosting services</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Heart className="w-12 h-12" />}
          title="No favorites yet"
          description="Save services you're interested in by clicking the heart icon."
          action={<Link to="/games" className="btn-primary">Browse Games</Link>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item, i) => {
            const game = games[item.service.game_id];
            return (
              <Reveal key={item.id} delay={i * 0.08} animation="scale-in">
              <div className="glass-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-white">{item.service.name}</h3>
                    <p className="text-xs text-slate-500">{game?.title}</p>
                  </div>
                  <button onClick={() => remove(item.id)} className="text-neon-red hover:scale-110 transition-transform">
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{item.service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-white">From ${item.service.base_price.toFixed(2)}</span>
                  <Link
                    to={`/games/${game?.slug}/${item.service.slug}`}
                    className="btn-secondary text-sm py-2 px-4"
                  >
                    Configure <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>
      )}
    </div>
  );
}
