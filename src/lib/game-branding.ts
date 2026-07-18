import type { Game } from '../types/database';

export interface GameBrand {
  slug: string;
  title: string;
  accent: string;
  accentRgb: string;
  secondary: string;
  heroGradient: string;
  heroPattern: 'lightning' | 'stadium' | 'tactical';
  tagline: string;
  estimatedTime: string;
  platforms: string[];
}

export const GAME_BRANDS: Record<string, GameBrand> = {
  'clash-royale': {
    slug: 'clash-royale',
    title: 'Clash Royale',
    accent: '#3b82f6',
    accentRgb: '59, 130, 246',
    secondary: '#06b6d4',
    heroGradient: 'from-blue-600/30 via-cyan-500/15 to-transparent',
    heroPattern: 'lightning',
    tagline: 'Climb the ladder. Crush the arena.',
    estimatedTime: '12-48 hours',
    platforms: ['Mobile', 'PC'],
  },
  'ea-sports-fc-26': {
    slug: 'ea-sports-fc-26',
    title: 'EA Sports FC 26',
    accent: '#22c55e',
    accentRgb: '34, 197, 94',
    secondary: '#06b6d4',
    heroGradient: 'from-green-600/30 via-emerald-500/15 to-transparent',
    heroPattern: 'stadium',
    tagline: 'Build your Ultimate Team. Dominate the pitch.',
    estimatedTime: '6-24 hours',
    platforms: ['PC', 'Console'],
  },
  'rainbow-six-siege': {
    slug: 'rainbow-six-siege',
    title: 'Rainbow Six Siege',
    accent: '#06b6d4',
    accentRgb: '6, 182, 212',
    secondary: '#3b82f6',
    heroGradient: 'from-cyan-600/30 via-blue-500/15 to-transparent',
    heroPattern: 'tactical',
    tagline: 'Tactical superiority. Operator excellence.',
    estimatedTime: '8-36 hours',
    platforms: ['PC', 'Console'],
  },
};

export function getGameBrand(game: Game): GameBrand {
  return (
    GAME_BRANDS[game.slug] ?? {
      slug: game.slug,
      title: game.title,
      accent: game.accent_color || '#3b82f6',
      accentRgb: '59, 130, 246',
      secondary: '#06b6d4',
      heroGradient: 'from-blue-600/30 via-cyan-500/15 to-transparent',
      heroPattern: 'lightning',
      tagline: game.description ?? 'Professional boosting services.',
      estimatedTime: '12-48 hours',
      platforms: ['PC'],
    }
  );
}
