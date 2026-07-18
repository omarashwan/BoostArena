import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Zap, Shield, Clock, Award, ArrowRight } from 'lucide-react';
import { useGame } from '../lib/hooks';
import { CardSkeleton } from '../components/ui/Skeleton';
import { Reveal } from '../components/ui/Animations';
import { ServiceCard } from '../components/ui/GameCard';
import { GameHeroPattern, useParallax } from '../components/ui/GameHeroPattern';
import { getGameBrand } from '../lib/game-branding';

export function GamePage() {
  const { slug } = useParams();
  const { game, services, loading } = useGame(slug);
  const { parallax, ref } = useParallax();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Game not found</h1>
        <Link to="/games" className="btn-primary">Back to Games</Link>
      </div>
    );
  }

  const brand = getGameBrand(game);
  const minPrice = services.length > 0 ? Math.min(...services.map((s) => s.base_price)) : 8;

  return (
    <div className="animate-fade-in">
      {/* ===== MASSIVE BRANDED HERO ===== */}
      <section ref={ref} className="relative min-h-[65vh] overflow-hidden flex items-end">
        {/* Background artwork */}
        <div className="absolute inset-0">
          <img
            src={game.image_url ?? ''}
            alt={game.title}
            className="w-full h-full object-cover"
            style={{ transform: `scale(1.05) translate(${parallax.x * 0.5}px, ${parallax.y * 0.5}px)`, transition: 'transform 0.4s ease-out' }}
          />
          {/* Multi-layer overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-transparent to-ink-950/40" />
          <div
            className="absolute inset-0 opacity-50"
            style={{ background: `radial-gradient(ellipse at 30% 80%, ${brand.accent}25, transparent 60%)` }}
          />
        </div>

        {/* Game-specific animated pattern */}
        <GameHeroPattern brand={brand} parallax={parallax} />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6 animate-fade-down">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/games" className="hover:text-white transition-colors">Games</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white font-medium">{game.title}</span>
          </div>

          {/* Title block */}
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="h-1.5 w-20 rounded-full mb-5" style={{ backgroundColor: brand.accent, boxShadow: `0 0 20px ${brand.accent}` }} />
            <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl text-white mb-4 text-shadow-lg leading-[1.05]">
              {game.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-6 leading-relaxed">{brand.tagline}</p>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-6 mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            {[
              { icon: Shield, label: 'Safe & Secure' },
              { icon: Clock, label: '24/7 Support' },
              { icon: Award, label: 'Money-Back Guarantee' },
              { icon: Zap, label: `${services.length} Services` },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${brand.accentRgb}20` }}
                >
                  <item.icon className="w-4 h-4" style={{ color: brand.accent }} />
                </div>
                {item.label}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:gap-3 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${brand.accent}, ${brand.secondary})`,
                boxShadow: `0 4px 20px ${brand.accent}40`,
              }}
            >
              Browse Services
              <ArrowRight className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="text-xs">Starting from</span>
              <span className="text-2xl font-display font-bold text-white">${minPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-ink-950 to-transparent pointer-events-none" />
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${brand.accentRgb}20` }}
            >
              <Zap className="w-5 h-5" style={{ color: brand.accent }} />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-white">Available Services</h2>
              <p className="text-sm text-slate-500">{services.length} services for {game.title}</p>
            </div>
          </div>
        </Reveal>

        {services.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <p className="text-slate-400">No services available for this game yet. Check back soon.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 0.06} animation="fade-up">
                <ServiceCard
                  game={game}
                  serviceSlug={service.slug}
                  serviceName={service.name}
                  serviceDescription={service.description}
                  serviceCategory={service.category}
                  basePrice={service.base_price}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
