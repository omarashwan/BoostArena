import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Zap, Smartphone, Monitor, Gamepad2, ChevronRight } from 'lucide-react';
import type { Game } from '../../types/database';
import { getGameBrand } from '../../lib/game-branding';

const platformIcons: Record<string, typeof Smartphone> = {
  Mobile: Smartphone,
  PC: Monitor,
  Console: Gamepad2,
};

export function GameCard({ game, serviceCount, minPrice }: { game: Game; serviceCount: number; minPrice?: number }) {
  const brand = getGameBrand(game);

  return (
    <Link
      to={`/games/${game.slug}`}
      className="group relative rounded-2xl overflow-hidden h-[500px] flex flex-col border border-white/10 transition-all duration-500 hover:border-white/20 hover:scale-[1.02]"
      style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
    >
      {/* Game artwork */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={game.image_url ?? ''}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          loading="lazy"
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/85 to-ink-950/10" />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-ink-950/70" />
        {/* Accent glow overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: `radial-gradient(ellipse at 50% 100%, ${brand.accent}25, transparent 70%)` }}
        />
        {/* Animated scan line */}
        <div
          className="absolute inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:top-0"
          style={{ top: '100%', background: `linear-gradient(90deg, transparent, ${brand.accent}, transparent)`, boxShadow: `0 0 20px ${brand.accent}` }}
        />
      </div>

      {/* Neon glow border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${brand.accent}60, 0 0 40px ${brand.accent}30` }}
      />

      {/* Top row: badges */}
      <div className="relative z-10 p-5 flex items-start justify-between">
        <div
          className="px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border flex items-center gap-1.5"
          style={{ backgroundColor: `${brand.accentRgb}25`, borderColor: `${brand.accentRgb}50`, color: brand.accent }}
        >
          <Zap className="w-3 h-3" />
          {serviceCount} Services
        </div>
        <div className="flex gap-1.5">
          {brand.platforms.map((p) => {
            const Icon = platformIcons[p] ?? Gamepad2;
            return (
              <div key={p} className="w-8 h-8 rounded-lg bg-ink-950/70 backdrop-blur-md border border-white/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-slate-400" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 mt-auto p-6">
        {/* Accent bar */}
        <div
          className="h-1 w-12 rounded-full mb-4 transition-all duration-500 group-hover:w-28"
          style={{ backgroundColor: brand.accent, boxShadow: `0 0 16px ${brand.accent}` }}
        />
        {/* Title */}
        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:translate-x-1 transition-transform duration-300">
          {game.title}
        </h3>
        <p className="text-sm text-slate-400 mb-5 line-clamp-2 leading-relaxed">{brand.tagline}</p>

        {/* Price + ETA section */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md"
                style={{ backgroundColor: `${brand.accentRgb}20`, color: brand.accent }}
              >
                Starting From
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-display font-bold text-white">${(minPrice ?? 8).toFixed(2)}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
              <Clock className="w-3.5 h-3.5" />
              Est. Time
            </div>
            <span className="text-sm font-semibold text-slate-300">{brand.estimatedTime}</span>
          </div>
        </div>

        {/* CTA button */}
        <div
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 group-hover:gap-3"
          style={{
            background: `linear-gradient(135deg, ${brand.accent}, ${brand.secondary})`,
            boxShadow: `0 4px 16px ${brand.accent}40`,
          }}
        >
          View Services
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export function ServiceCard({
  game,
  serviceSlug,
  serviceName,
  serviceDescription,
  serviceCategory,
  basePrice,
}: {
  game: Game;
  serviceSlug: string;
  serviceName: string;
  serviceDescription: string | null;
  serviceCategory: string | null;
  basePrice: number;
}) {
  const brand = getGameBrand(game);

  return (
    <Link
      to={`/games/${game.slug}/${serviceSlug}`}
      className="group relative rounded-2xl overflow-hidden border border-white/10 transition-all duration-500 hover:border-white/20 hover:scale-[1.02] hover:-translate-y-1"
      style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
    >
      {/* Background artwork strip */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={game.image_url ?? ''}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-transparent" />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(180deg, ${brand.accent}20, transparent)` }}
        />
        {/* Category badge */}
        {serviceCategory && (
          <div className="absolute top-3 right-3">
            <span
              className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border"
              style={{ backgroundColor: `${brand.accentRgb}25`, borderColor: `${brand.accentRgb}50`, color: brand.accent }}
            >
              {serviceCategory}
            </span>
          </div>
        )}
        {/* Premium icon */}
        <div
          className="absolute -bottom-5 left-5 w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
          style={{
            backgroundColor: `${brand.accentRgb}20`,
            borderColor: `${brand.accentRgb}50`,
            boxShadow: `0 0 20px ${brand.accent}40`,
          }}
        >
          <Zap className="w-5 h-5" style={{ color: brand.accent }} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 pt-7">
        <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:translate-x-1 transition-transform duration-300">
          {serviceName}
        </h3>
        <p className="text-sm text-slate-400 mb-4 line-clamp-2 leading-relaxed">
          {serviceDescription ?? 'Professional boosting service tailored to your needs.'}
        </p>

        {/* Price + ETA */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-0.5">Starting From</span>
            <span className="text-xl font-display font-bold text-white">${basePrice.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            {brand.estimatedTime}
          </div>
        </div>

        {/* CTA */}
        <div
          className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 group-hover:gap-3"
          style={{
            background: `linear-gradient(135deg, ${brand.accent}, ${brand.secondary})`,
            boxShadow: `0 4px 12px ${brand.accent}30`,
          }}
        >
          Get Started
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>

      {/* Hover glow border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${brand.accent}50, 0 0 30px ${brand.accent}25` }}
      />
    </Link>
  );
}
