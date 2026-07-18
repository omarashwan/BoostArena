import { Gamepad2 } from 'lucide-react';
import { useGames } from '../lib/hooks';
import { CardSkeleton } from '../components/ui/Skeleton';
import { Reveal } from '../components/ui/Animations';
import { GameCard } from '../components/ui/GameCard';

export function GamesPage() {
  const { games, loading } = useGames();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <Reveal>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
            <Gamepad2 className="w-4 h-4 text-neon-blue" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">All Games</span>
          </div>
          <h1 className="section-heading mb-4">Choose Your Game</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">Browse our full catalog of supported games and boosting services</p>
        </div>
      </Reveal>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, i) => (
            <Reveal key={game.id} delay={i * 0.12} animation="scale-in">
              <GameCard game={game} serviceCount={10} minPrice={8} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
