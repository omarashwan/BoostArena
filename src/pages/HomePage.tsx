import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Trophy, Users, Star, Shield, Clock, ChevronDown, Gamepad2, PlayCircle, Sparkles, TrendingUp, Award, ThumbsUp } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useGames, useTestimonials, useFaqs, useBanners, useSettings } from '../lib/hooks';
import { CardSkeleton } from '../components/ui/Skeleton';
import { Reveal, Counter } from '../components/ui/Animations';
import { GameCard } from '../components/ui/GameCard';

export function HomePage() {
  const { games, loading } = useGames();
  const { testimonials, loading: tLoading } = useTestimonials();
  const { faqs, loading: fLoading } = useFaqs();
  const { banners } = useBanners();
  const { settings } = useSettings();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setParallax({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const stats = [
    { label: 'Orders Completed', value: parseInt((settings.stats_orders_completed as string) ?? '48291'), icon: Trophy, color: 'text-neon-amber' },
    { label: 'Happy Customers', value: parseInt((settings.stats_happy_customers as string) ?? '18234'), icon: Users, color: 'text-neon-blue' },
    { label: 'Active Boosters', value: parseInt((settings.stats_active_boosters as string) ?? '347'), icon: Zap, color: 'text-neon-cyan' },
    { label: '5-Star Reviews', value: parseInt((settings.stats_reviews as string) ?? '9847'), icon: Star, color: 'text-neon-purple' },
  ];

  const trustBadges = [
    { icon: Shield, label: 'Secure & Safe', desc: 'Bank-level encryption' },
    { icon: Clock, label: '24/7 Support', desc: 'Always here for you' },
    { icon: Users, label: 'Verified Boosters', desc: 'Vetted professionals' },
    { icon: Award, label: 'Money-Back Guarantee', desc: '100% satisfaction' },
  ];

  const howItWorks = [
    { step: '01', title: 'Choose Your Game', desc: 'Browse our catalog and select the game you want to boost in.', icon: Gamepad2 },
    { step: '02', title: 'Configure Your Order', desc: 'Pick a service, set your current and desired rank, and customize options.', icon: TrendingUp },
    { step: '03', title: 'We Start Boosting', desc: 'A verified booster is assigned and begins working on your order immediately.', icon: Zap },
    { step: '04', title: 'Track & Enjoy', desc: 'Watch real-time progress in your dashboard and enjoy your new rank.', icon: Trophy },
  ];

  return (
    <div className="animate-fade-in">
      {/* ===== CINEMATIC HERO ===== */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background layers */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900/90 to-ink-950" />
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-neon-blue/20 rounded-full blur-[150px] animate-pulse-glow"
            style={{ transform: `translate(calc(-50% + ${parallax.x}px), ${parallax.y}px)` }}
          />
          <div
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neon-purple/15 rounded-full blur-[120px] animate-pulse-glow"
            style={{ animationDelay: '2s', transform: `translate(${-parallax.x * 0.5}px, ${-parallax.y * 0.5}px)` }}
          />
          <div
            className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse-glow"
            style={{ animationDelay: '3s', transform: `translate(${parallax.x * 0.3}px, ${parallax.y * 0.3}px)` }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center py-20 relative z-10">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green" />
            </span>
            <span className="text-xs font-medium text-slate-300">
              <span className="text-neon-green font-semibold">347</span> boosters online now
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-8xl text-white mb-6 leading-[1.05] animate-fade-up text-shadow-lg" style={{ animationDelay: '0.1s' }}>
            {settings.hero_title as string ?? 'Dominate Your Game'}
            <br />
            <span className="text-gradient">Like a Pro</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            {settings.hero_subtitle as string ?? 'Professional boosting for elite players. Climb ranks, unlock rewards, and play like a pro.'}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/games" className="btn-primary text-base px-8 py-4 group text-lg">
              Explore Games
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/signup" className="btn-secondary text-base px-8 py-4 text-lg">
              <PlayCircle className="w-5 h-5" />
              Create Account
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-6 mt-14 animate-fade-up flex-wrap" style={{ animationDelay: '0.4s' }}>
            {[
              { icon: Shield, label: 'Secure & Safe' },
              { icon: Clock, label: '24/7 Support' },
              { icon: Users, label: 'Verified Boosters' },
              { icon: Award, label: 'Money-Back Guarantee' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                <item.icon className="w-4 h-4 text-neon-blue" />
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-1 text-slate-600">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* ===== BANNER ===== */}
      {banners.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Reveal>
            <Link to={banners[0].link ?? '/games'} className="block glass-card p-6 sm:p-8 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/15 via-neon-blue/10 to-neon-cyan/15 group-hover:opacity-150 transition-opacity duration-500" />
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-neon-purple/20 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-700" />
              <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-1">{banners[0].title}</h3>
                    <p className="text-slate-400">{banners[0].subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-neon-blue group-hover:translate-x-2 transition-transform flex-shrink-0" />
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      {/* ===== STATS ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="glass-card p-6 text-center group relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-neon-blue/5 to-transparent" />
                <div className="relative">
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color} group-hover:scale-125 transition-transform duration-300`} />
                  <div className="text-3xl lg:text-4xl font-display font-bold text-white mb-1">
                    <Counter value={stat.value} />
                  </div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== FEATURED GAMES ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Gamepad2 className="w-4 h-4 text-neon-blue" />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Featured Games</span>
            </div>
            <h2 className="section-heading mb-4">Choose Your Battlefield</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Select from our catalog of supported games and start dominating today</p>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {games.map((game, i) => (
              <Reveal key={game.id} delay={i * 0.15} animation="scale-in">
                <GameCard game={game} serviceCount={10} minPrice={8} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Zap className="w-4 h-4 text-neon-cyan" />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">How It Works</span>
            </div>
            <h2 className="section-heading mb-4">Boost in 4 Simple Steps</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">From order to victory in record time</p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />

          {howItWorks.map((step, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <div className="glass-card p-6 text-center group relative">
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-neon-blue" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-neon-blue to-neon-cyan text-white text-xs font-bold flex items-center justify-center shadow-glow-blue">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display font-bold text-white mb-2 text-lg">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== TRUST BADGES ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trustBadges.map((badge, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="glass-card p-5 flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/15 to-neon-cyan/15 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <badge.icon className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{badge.label}</h3>
                  <p className="text-xs text-slate-500">{badge.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <ThumbsUp className="w-4 h-4 text-neon-green" />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Testimonials</span>
            </div>
            <h2 className="section-heading mb-4">What Players Say</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Trusted by thousands of gamers worldwide</p>
          </div>
        </Reveal>

        {tLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1} animation="scale-in">
                <div className="glass-card p-6 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/5 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-neon-amber text-neon-amber" />
                      ))}
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-5">"{t.body}"</p>
                    <div className="flex items-center gap-3">
                      {t.avatar_url ? (
                        <img src={t.avatar_url} alt={t.author} className="w-11 h-11 rounded-full object-cover ring-2 ring-white/10" loading="lazy" />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-semibold">
                          {t.author.charAt(0)}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-semibold text-white">{t.author}</div>
                        {t.role && <div className="text-xs text-slate-500">{t.role}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* ===== FAQ ===== */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
              <Sparkles className="w-4 h-4 text-neon-purple" />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">FAQ</span>
            </div>
            <h2 className="section-heading mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-400 text-lg">Everything you need to know about our services</p>
          </div>
        </Reveal>

        {fLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
          </div>
        ) : (
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <Reveal key={faq.id} delay={i * 0.05}>
                <div className="glass-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left group"
                  >
                    <span className="font-semibold text-white pr-4 group-hover:text-neon-blue transition-colors">{faq.question}</span>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${openFaq === i ? 'bg-neon-blue/20 rotate-180' : 'bg-white/5'}`}>
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaq === i ? 'max-h-96' : 'max-h-0'}`}>
                    <p className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* ===== CTA ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Reveal animation="scale-in">
          <div className="glass-strong p-8 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-neon-purple/10 to-neon-cyan/10" />
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] animate-pulse-glow" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mb-4 text-shadow-lg">Ready to Rank Up?</h2>
              <p className="text-slate-400 max-w-2xl mx-auto mb-8 text-lg">
                Join thousands of players who have already reached their dream ranks with BoostArena.
              </p>
              <Link to="/signup" className="btn-primary text-base px-10 py-4 inline-flex text-lg group">
                Get Started Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
