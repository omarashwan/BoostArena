import { useEffect, useRef, useState } from 'react';
import type { GameBrand } from '../../lib/game-branding';

export function GameHeroPattern({ brand, parallax }: { brand: GameBrand; parallax: { x: number; y: number } }) {
  const pattern = brand.heroPattern;
  const accent = brand.accent;
  const accentRgb = brand.accentRgb;
  const secondary = brand.secondary;

  if (pattern === 'lightning') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Arena ground glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-1/2 rounded-[100%] opacity-40"
          style={{ background: `radial-gradient(ellipse at center bottom, ${accent}30, transparent 70%)` }}
        />
        {/* Lightning bolts */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${15 + i * 22}%`,
              top: `${5 + (i % 2) * 15}%`,
              transform: `translate(${parallax.x * (0.3 + i * 0.15)}px, ${parallax.y * (0.3 + i * 0.15)}px)`,
              transition: 'transform 0.4s ease-out',
            }}
          >
            <svg width="40" height="120" viewBox="0 0 40 120" fill="none">
              <path
                d={`M20 0 L${10 + i * 3} 40 L25 45 L${15 + i * 2} 80 L30 85 L20 120`}
                stroke={accent}
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
                style={{ filter: `drop-shadow(0 0 8px ${accent})` }}
              />
            </svg>
          </div>
        ))}
        {/* Trophy glow orbs */}
        <div
          className="absolute top-1/4 right-10 w-24 h-24 rounded-full blur-[40px] animate-pulse-glow"
          style={{ background: `${accent}40`, transform: `translate(${parallax.x * 0.2}px, ${parallax.y * 0.2}px)`, transition: 'transform 0.5s ease-out' }}
        />
        <div
          className="absolute bottom-1/4 left-10 w-32 h-32 rounded-full blur-[50px] animate-pulse-glow"
          style={{ background: `${secondary}30`, animationDelay: '1.5s', transform: `translate(${-parallax.x * 0.2}px, ${-parallax.y * 0.2}px)`, transition: 'transform 0.5s ease-out' }}
        />
      </div>
    );
  }

  if (pattern === 'stadium') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Pitch glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 opacity-50"
          style={{ background: `linear-gradient(180deg, transparent, ${accent}25)` }}
        />
        {/* Stadium light cones */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute top-0 animate-pulse-glow"
            style={{
              left: `${10 + i * 25}%`,
              width: '200px',
              height: '100%',
              background: `linear-gradient(180deg, ${accent}20, transparent 60%)`,
              transform: `skewX(${i % 2 === 0 ? -15 : 15}deg) translateX(${parallax.x * 0.2}px)`,
              transformOrigin: 'top',
              transition: 'transform 0.5s ease-out',
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
        {/* Floating particles (crowd sparks) */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`p${i}`}
            className="absolute rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 50}%`,
              width: '3px',
              height: '3px',
              background: accent,
              opacity: 0.4,
              boxShadow: `0 0 6px ${accent}`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
              transform: `translate(${parallax.x * 0.1}px, ${parallax.y * 0.1}px)`,
              transition: 'transform 0.5s ease-out',
            }}
          />
        ))}
      </div>
    );
  }

  // tactical
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Smoke clouds */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute rounded-full blur-[80px] animate-float-slow"
          style={{
            left: `${10 + i * 30}%`,
            top: `${20 + (i % 2) * 30}%`,
            width: '300px',
            height: '200px',
            background: `${accent}15`,
            animationDelay: `${i * 2}s`,
            transform: `translate(${parallax.x * 0.15}px, ${parallax.y * 0.15}px)`,
            transition: 'transform 0.6s ease-out',
          }}
        />
      ))}
      {/* Tactical grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(${accent}30 1px, transparent 1px), linear-gradient(90deg, ${accent}30 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 70%)',
        }}
      />
      {/* Scan line */}
      <div
        className="absolute inset-x-0 h-px animate-pulse-glow"
        style={{ top: '50%', background: `linear-gradient(90deg, transparent, ${accent}, transparent)`, boxShadow: `0 0 20px ${accent}` }}
      />
      {/* Operator silhouettes (abstract) */}
      {[0, 1].map((i) => (
        <div
          key={i}
          className="absolute bottom-0 animate-float"
          style={{
            left: i === 0 ? '15%' : '75%',
            width: '120px',
            height: '60%',
            background: `linear-gradient(180deg, transparent, ${accentRgb}08 60%, ${accentRgb}15)`,
            borderRadius: '50% 50% 0 0',
            transform: `translate(${parallax.x * (i === 0 ? 0.2 : -0.2)}px, ${parallax.y * 0.1}px)`,
            transition: 'transform 0.5s ease-out',
          }}
        />
      ))}
    </div>
  );
}

export function useParallax() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setParallax({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return { parallax, ref };
}
