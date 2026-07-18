/*
# Seed catalog data for BoostArena

1. Overview
Populates games (Clash Royale, EA Sports FC 26, Rainbow Six Siege), their services,
service options (with pricing modifiers), testimonials, FAQs, banners, and default settings.

2. Data inserted
- 3 games with hero images and accent colors.
- 30 services (10 per game) with base prices and categories.
- Service options for each service with choices and price modifiers (stored as JSONB).
- 6 testimonials, 8 FAQs, 1 banner, default site settings.

3. Pricing model
Each service has a base_price. Options carry choices with price deltas:
  {"choices": [{"label":"Gold","value":"gold","price":0}, ...]}
The frontend price calculator sums base_price + selected choice prices + priority multiplier.
*/

-- Games
INSERT INTO public.games (title, slug, description, image_url, accent_color, sort_order, active) VALUES
('Clash Royale', 'clash-royale', 'Real-time PvP arena battles. Push trophies, level cards, dominate clan wars.', 'https://images.pexels.com/photos/2029363/pexels-photo-2029363.jpeg?auto=compress&cs=tinysrgb&w=1200', '#f59e0b', 1, true),
('EA Sports FC 26', 'ea-sports-fc-26', 'Next-gen football. Climb divisions, qualify for champions, complete evolutions.', 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=1200', '#22c55e', 2, true),
('Rainbow Six Siege', 'rainbow-six-siege', 'Tactical 5v5 shooter. Rank up, improve K/D, push champion.', 'https://images.pexels.com/photos/2029363/pexels-photo-2029363.jpeg?auto=compress&cs=tinysrgb&w=1200', '#3b82f6', 3, true)
ON CONFLICT (slug) DO NOTHING;

DO $$
DECLARE
  cr uuid; fc uuid; r6 uuid;
BEGIN
  SELECT id INTO cr FROM public.games WHERE slug='clash-royale';
  SELECT id INTO fc FROM public.games WHERE slug='ea-sports-fc-26';
  SELECT id INTO r6 FROM public.games WHERE slug='rainbow-six-siege';

  -- ===== CLASH ROYALE SERVICES =====
  INSERT INTO public.services (game_id, name, slug, description, category, base_price, sort_order, active) VALUES
  (cr, 'Trophy Push', 'trophy-push', 'Climb the trophy ladder fast with pro players.', 'Trophies', 15.00, 1, true),
  (cr, 'Ranked League Push', 'ranked-league-push', 'Reach your target league rank in ranked mode.', 'Ranked', 25.00, 2, true),
  (cr, 'Arena Unlock', 'arena-unlock', 'Unlock specific arenas locked behind trophy walls.', 'Trophies', 12.00, 3, true),
  (cr, 'Card Leveling', 'card-leveling', 'Level up your cards to max without the grind.', 'Progression', 18.00, 4, true),
  (cr, 'Mastery Farming', 'mastery-farming', 'Farm mastery points and complete mastery quests.', 'Progression', 14.00, 5, true),
  (cr, 'Clan War Assistance', 'clan-war-assistance', 'Win your clan war battles and secure rewards.', 'Clan', 20.00, 6, true),
  (cr, 'Classic Challenges', 'classic-challenges', 'Complete classic challenges with a perfect run.', 'Challenges', 10.00, 7, true),
  (cr, 'Grand Challenges', 'grand-challenges', 'Win grand challenges and stack the rewards.', 'Challenges', 16.00, 8, true),
  (cr, 'Daily Tasks', 'daily-tasks', 'Clear your daily tasks and quests automatically.', 'Progression', 8.00, 9, true),
  (cr, 'Coaching', 'coaching', '1-on-1 coaching from top-tier Clash Royale players.', 'Coaching', 30.00, 10, true)
  ON CONFLICT (game_id, slug) DO NOTHING;

  INSERT INTO public.service_options (service_id, key, label, type, choices, required, sort_order) VALUES
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='trophy-push'), 'current_trophies', 'Current Trophies', 'select',
    '{"choices":[{"label":"0-1000","value":"0-1000","price":0},{"label":"1000-2000","value":"1000-2000","price":0},{"label":"2000-3000","value":"2000-3000","price":5},{"label":"3000-4000","value":"3000-4000","price":10},{"label":"4000-5000","value":"4000-5000","price":15},{"label":"5000-6000","value":"5000-6000","price":25},{"label":"6000+","value":"6000+","price":40}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='trophy-push'), 'desired_trophies', 'Desired Trophies', 'select',
    '{"choices":[{"label":"1000","value":"1000","price":5},{"label":"2000","value":"2000","price":10},{"label":"3000","value":"3000","price":20},{"label":"4000","value":"4000","price":35},{"label":"5000","value":"5000","price":55},{"label":"6000","value":"6000","price":80},{"label":"7000","value":"7000","price":120},{"label":"8000","value":"8000","price":180}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='trophy-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='trophy-push'), 'express_order', 'Express Order', 'checkbox',
    '{"choices":[{"label":"Express (+30%)","value":"express","price":0}]}'::jsonb, false, 4),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='trophy-push'), 'special_instructions', 'Special Instructions', 'text', 'null'::jsonb, false, 5),

  ((SELECT id FROM public.services WHERE game_id=cr AND slug='ranked-league-push'), 'current_league', 'Current League', 'select',
    '{"choices":[{"label":"Challenger I","value":"challenger-1","price":0},{"label":"Challenger II","value":"challenger-2","price":0},{"label":"Challenger III","value":"challenger-3","price":5},{"label":"Master I","value":"master-1","price":10},{"label":"Master II","value":"master-2","price":15},{"label":"Master III","value":"master-3","price":20},{"label":"Grand Champion","value":"grand-champion","price":35},{"label":"Ultimate Champion","value":"ultimate-champion","price":60}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='ranked-league-push'), 'desired_league', 'Desired League', 'select',
    '{"choices":[{"label":"Challenger II","value":"challenger-2","price":5},{"label":"Challenger III","value":"challenger-3","price":10},{"label":"Master I","value":"master-1","price":20},{"label":"Master II","value":"master-2","price":30},{"label":"Master III","value":"master-3","price":45},{"label":"Grand Champion","value":"grand-champion","price":70},{"label":"Ultimate Champion","value":"ultimate-champion","price":120}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='ranked-league-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='ranked-league-push'), 'special_instructions', 'Special Instructions', 'text', 'null'::jsonb, false, 4),

  ((SELECT id FROM public.services WHERE game_id=cr AND slug='arena-unlock'), 'specific_arena', 'Specific Arena', 'select',
    '{"choices":[{"label":"Goblin Stadium","value":"goblin-stadium","price":5},{"label":"Bone Pit","value":"bone-pit","price":8},{"label":"Barbarian Bowl","value":"barbarian-bowl","price":12},{"label":"Spell Valley","value":"spell-valley","price":16},{"label":"Builders Workshop","value":"builders-workshop","price":20},{"label":"P.E.K.K.A Playhouse","value":"pekka-playhouse","price":28},{"label":"Royal Arena","value":"royal-arena","price":38},{"label":"Legendary Arena","value":"legendary-arena","price":55}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='arena-unlock'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='arena-unlock'), 'special_instructions', 'Special Instructions', 'text', 'null'::jsonb, false, 3),

  ((SELECT id FROM public.services WHERE game_id=cr AND slug='card-leveling'), 'cards_required', 'Cards Required', 'select',
    '{"choices":[{"label":"1 Card to Lvl 13","value":"1-13","price":12},{"label":"2 Cards to Lvl 13","value":"2-13","price":22},{"label":"3 Cards to Lvl 13","value":"3-13","price":32},{"label":"1 Card to Lvl 14","value":"1-14","price":25},{"label":"2 Cards to Lvl 14","value":"2-14","price":45},{"label":"3 Cards to Lvl 14","value":"3-14","price":65}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='card-leveling'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='card-leveling'), 'special_instructions', 'Special Instructions', 'text', 'null'::jsonb, false, 3),

  ((SELECT id FROM public.services WHERE game_id=cr AND slug='mastery-farming'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='clan-war-assistance'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='classic-challenges'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='grand-challenges'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='daily-tasks'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='coaching'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=cr AND slug='coaching'), 'special_instructions', 'Special Instructions', 'text', 'null'::jsonb, false, 2)
  ON CONFLICT (service_id, key) DO NOTHING;

  -- ===== EA SPORTS FC 26 SERVICES =====
  INSERT INTO public.services (game_id, name, slug, description, category, base_price, sort_order, active) VALUES
  (fc, 'Division Rivals Boost', 'division-rivals-boost', 'Climb divisions in Rivals with elite players.', 'Rivals', 20.00, 1, true),
  (fc, 'Champions Finals', 'champions-finals', 'Win matches in Champions Finals weekend league.', 'Champions', 35.00, 2, true),
  (fc, 'Champions Qualification', 'champions-qualification', 'Qualify for the Champions Weekend League.', 'Champions', 25.00, 3, true),
  (fc, 'Seasonal Objectives', 'seasonal-objectives', 'Complete seasonal objectives and earn rewards.', 'Objectives', 18.00, 4, true),
  (fc, 'Evolution Completion', 'evolution-completion', 'Finish evolutions and upgrade your players.', 'Progression', 22.00, 5, true),
  (fc, 'Rush Mode', 'rush-mode', 'Dominate Rush mode and stack wins fast.', 'Rush', 16.00, 6, true),
  (fc, 'Squad Battles', 'squad-battles', 'Top the Squad Battles leaderboard each week.', 'Squad Battles', 14.00, 7, true),
  (fc, 'Friendly Objectives', 'friendly-objectives', 'Clear friendly mode objectives quickly.', 'Objectives', 12.00, 8, true),
  (fc, 'Coins Package', 'coins-package', 'Placeholder - no real-money coin trading. Coaching alternative.', 'Placeholder', 0.00, 9, true),
  (fc, 'Coaching', 'coaching', '1-on-1 coaching from elite FC 26 players.', 'Coaching', 30.00, 10, true)
  ON CONFLICT (game_id, slug) DO NOTHING;

  INSERT INTO public.service_options (service_id, key, label, type, choices, required, sort_order) VALUES
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='division-rivals-boost'), 'current_division', 'Current Division', 'select',
    '{"choices":[{"label":"Div 10","value":"div-10","price":0},{"label":"Div 9","value":"div-9","price":0},{"label":"Div 8","value":"div-8","price":5},{"label":"Div 7","value":"div-7","price":10},{"label":"Div 6","value":"div-6","price":15},{"label":"Div 5","value":"div-5","price":20},{"label":"Div 4","value":"div-4","price":30},{"label":"Div 3","value":"div-3","price":45},{"label":"Div 2","value":"div-2","price":60},{"label":"Div 1","value":"div-1","price":80}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='division-rivals-boost'), 'target_division', 'Target Division', 'select',
    '{"choices":[{"label":"Div 9","value":"div-9","price":5},{"label":"Div 8","value":"div-8","price":10},{"label":"Div 7","value":"div-7","price":18},{"label":"Div 6","value":"div-6","price":28},{"label":"Div 5","value":"div-5","price":40},{"label":"Div 4","value":"div-4","price":55},{"label":"Div 3","value":"div-3","price":75},{"label":"Div 2","value":"div-2","price":100},{"label":"Div 1","value":"div-1","price":140},{"label":"Elite","value":"elite","price":200}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='division-rivals-boost'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0},{"label":"PC","value":"pc","price":0}]}'::jsonb, true, 3),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='division-rivals-boost'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 4),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='division-rivals-boost'), 'special_notes', 'Special Notes', 'text', 'null'::jsonb, false, 5),

  ((SELECT id FROM public.services WHERE game_id=fc AND slug='champions-finals'), 'champions_wins', 'Champions Wins (0-15)', 'select',
    '{"choices":[{"label":"4 Wins","value":"4","price":35},{"label":"6 Wins","value":"6","price":55},{"label":"8 Wins","value":"8","price":80},{"label":"11 Wins","value":"11","price":120},{"label":"14 Wins","value":"14","price":170},{"label":"15 Wins (Rank 1)","value":"15","price":220}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='champions-finals'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0},{"label":"PC","value":"pc","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='champions-finals'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=fc AND slug='champions-qualification'), 'qualification', 'Qualification', 'select',
    '{"choices":[{"label":"Qualify Only","value":"qualify","price":25},{"label":"Qualify + 4 Wins","value":"qualify-4","price":45},{"label":"Qualify + 8 Wins","value":"qualify-8","price":70}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='champions-qualification'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0},{"label":"PC","value":"pc","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='champions-qualification'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=fc AND slug='seasonal-objectives'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='evolution-completion'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='rush-mode'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='squad-battles'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='friendly-objectives'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='coins-package'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='coaching'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=fc AND slug='coaching'), 'special_notes', 'Special Notes', 'text', 'null'::jsonb, false, 2)
  ON CONFLICT (service_id, key) DO NOTHING;

  -- ===== RAINBOW SIX SIEGE SERVICES =====
  INSERT INTO public.services (game_id, name, slug, description, category, base_price, sort_order, active) VALUES
  (r6, 'Ranked Boost', 'ranked-boost', 'Climb the ranked ladder with pro operators.', 'Ranked', 20.00, 1, true),
  (r6, 'Rank Placement Matches', 'rank-placement-matches', 'Complete your placement matches and place high.', 'Ranked', 25.00, 2, true),
  (r6, 'K/D Improvement', 'kd-improvement', 'Boost your kill/death ratio with elite gameplay.', 'Stats', 18.00, 3, true),
  (r6, 'Win Boost', 'win-boost', 'Stack wins fast and climb the ladder.', 'Wins', 15.00, 4, true),
  (r6, 'Champion Push', 'champion-push', 'Reach the elite Champion rank.', 'Ranked', 80.00, 5, true),
  (r6, 'Emerald Push', 'emerald-push', 'Push to Emerald rank with confidence.', 'Ranked', 55.00, 6, true),
  (r6, 'Diamond Push', 'diamond-push', 'Reach Diamond rank with top-tier boosters.', 'Ranked', 45.00, 7, true),
  (r6, 'Platinum Push', 'platinum-push', 'Secure Platinum rank efficiently.', 'Ranked', 30.00, 8, true),
  (r6, 'Gold Push', 'gold-push', 'Climb to Gold and stay there.', 'Ranked', 18.00, 9, true),
  (r6, 'Coaching', 'coaching', '1-on-1 coaching from Champion-tier Siege players.', 'Coaching', 30.00, 10, true)
  ON CONFLICT (game_id, slug) DO NOTHING;

  INSERT INTO public.service_options (service_id, key, label, type, choices, required, sort_order) VALUES
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='ranked-boost'), 'current_rank', 'Current Rank', 'select',
    '{"choices":[{"label":"Copper","value":"copper","price":0},{"label":"Bronze","value":"bronze","price":0},{"label":"Silver","value":"silver","price":5},{"label":"Gold","value":"gold","price":10},{"label":"Platinum","value":"platinum","price":20},{"label":"Emerald","value":"emerald","price":35},{"label":"Diamond","value":"diamond","price":55},{"label":"Champion","value":"champion","price":80}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='ranked-boost'), 'desired_rank', 'Desired Rank', 'select',
    '{"choices":[{"label":"Bronze","value":"bronze","price":5},{"label":"Silver","value":"silver","price":12},{"label":"Gold","value":"gold","price":22},{"label":"Platinum","value":"platinum","price":38},{"label":"Emerald","value":"emerald","price":55},{"label":"Diamond","value":"diamond","price":80},{"label":"Champion","value":"champion","price":130}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='ranked-boost'), 'region', 'Region', 'select',
    '{"choices":[{"label":"NA","value":"na","price":0},{"label":"EU","value":"eu","price":0},{"label":"ASIA","value":"asia","price":0}]}'::jsonb, true, 3),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='ranked-boost'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 4),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='ranked-boost'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 5),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='rank-placement-matches'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='rank-placement-matches'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 2),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='kd-improvement'), 'target_kd', 'Target K/D', 'select',
    '{"choices":[{"label":"1.5 K/D","value":"1.5","price":18},{"label":"2.0 K/D","value":"2.0","price":35},{"label":"2.5 K/D","value":"2.5","price":55},{"label":"3.0+ K/D","value":"3.0","price":80}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='kd-improvement'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='kd-improvement'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='win-boost'), 'wins', 'Number of Wins', 'select',
    '{"choices":[{"label":"5 Wins","value":"5","price":15},{"label":"10 Wins","value":"10","price":28},{"label":"15 Wins","value":"15","price":40},{"label":"20 Wins","value":"20","price":55}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='win-boost'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='win-boost'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='champion-push'), 'current_rp', 'Current RP', 'select',
    '{"choices":[{"label":"Diamond (low)","value":"diamond-low","price":0},{"label":"Diamond (mid)","value":"diamond-mid","price":20},{"label":"Diamond (high)","value":"diamond-high","price":40}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='champion-push'), 'target_rp', 'Target RP', 'select',
    '{"choices":[{"label":"Champion (low)","value":"champion-low","price":80},{"label":"Champion (mid)","value":"champion-mid","price":120},{"label":"Champion (high)","value":"champion-high","price":180}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='champion-push'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 3),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='champion-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 4),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='emerald-push'), 'current_rank', 'Current Rank', 'select',
    '{"choices":[{"label":"Gold","value":"gold","price":0},{"label":"Platinum","value":"platinum","price":0}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='emerald-push'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='emerald-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='diamond-push'), 'current_rank', 'Current Rank', 'select',
    '{"choices":[{"label":"Silver","value":"silver","price":0},{"label":"Gold","value":"gold","price":0},{"label":"Platinum","value":"platinum","price":10},{"label":"Emerald","value":"emerald","price":20}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='diamond-push'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='diamond-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='platinum-push'), 'current_rank', 'Current Rank', 'select',
    '{"choices":[{"label":"Copper","value":"copper","price":0},{"label":"Bronze","value":"bronze","price":0},{"label":"Silver","value":"silver","price":0},{"label":"Gold","value":"gold","price":5}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='platinum-push'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='platinum-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='gold-push'), 'current_rank', 'Current Rank', 'select',
    '{"choices":[{"label":"Copper","value":"copper","price":0},{"label":"Bronze","value":"bronze","price":0},{"label":"Silver","value":"silver","price":5}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='gold-push'), 'platform', 'Platform', 'select',
    '{"choices":[{"label":"PC","value":"pc","price":0},{"label":"PlayStation","value":"playstation","price":0},{"label":"Xbox","value":"xbox","price":0}]}'::jsonb, true, 2),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='gold-push'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 3),

  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='coaching'), 'priority', 'Priority', 'select',
    '{"choices":[{"label":"Standard","value":"standard","price":0},{"label":"Priority","value":"priority","price":15},{"label":"Express","value":"express","price":30}]}'::jsonb, true, 1),
  ((SELECT id FROM public.services WHERE game_id=r6 AND slug='coaching'), 'special_instructions', 'Special Instructions', 'text', 'null'::jsonb, false, 2)
  ON CONFLICT (service_id, key) DO NOTHING;
END $$;

-- Testimonials
INSERT INTO public.testimonials (author, role, avatar_url, rating, body, active, sort_order) VALUES
('Marcus L.', 'Grand Champion Player', 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200', 5, 'BoostArena took me from Gold to Champion in under a week. The booster was professional, communicative, and insanely skilled. Worth every cent.', true, 1),
('Sofia R.', 'Pro Streamer', 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200', 5, 'I was skeptical at first but the whole process was seamless. My account was safe, the booster kept me updated, and I hit Diamond faster than I thought possible.', true, 2),
('James K.', 'FC 26 Enthusiast', 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=200', 5, 'Qualified for Champions Finals for the first time thanks to BoostArena. The coaching session after was eye-opening. 10/10 would recommend.', true, 3),
('Aisha M.', 'Clash Royale Competitor', 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200', 5, 'From 4000 to 6000 trophies in 3 days. The team was responsive and the price was fair. My cards are maxed and my clan is thriving.', true, 4),
('Diego P.', 'Ranked Grinder', 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200', 5, 'Best boosting service I have used. Transparent pricing, fast delivery, and the live order tracking kept me at ease the entire time.', true, 5),
('Emma T.', 'Esports Coach', 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=200', 5, 'The coaching here is top-tier. My students have improved dramatically after sessions with BoostArena pros. Professional from start to finish.', true, 6)
ON CONFLICT DO NOTHING;

-- FAQs
INSERT INTO public.faqs (question, answer, category, sort_order, active) VALUES
('Is using a boosting service safe for my account?', 'Yes. Our boosters use VPNs to match your region, never chat on your behalf, and follow strict safety protocols. We never share your credentials with third parties.', 'Safety', 1, true),
('How long does an order take to complete?', 'It depends on the service and scope. Most ranked boosts complete within 24-72 hours. Express priority options are available for faster delivery. You will see an estimated time at checkout.', 'Orders', 2, true),
('Can I watch my booster play?', 'Absolutely. For an additional fee you can enable play-with-booster mode where you party up with your booster rather than sharing your account. Look for this option at checkout.', 'Orders', 3, true),
('What payment methods do you accept?', 'We accept all major credit and debit cards through our secure payment processor. All transactions are encrypted and PCI-compliant.', 'Payments', 4, true),
('Do you offer refunds?', 'If an order has not started yet, you can request a full refund. For in-progress orders, we offer partial refunds based on completion. Completed orders are non-refundable.', 'Payments', 5, true),
('How do I track my order?', 'Once your order is placed, you get a tracking link. Your dashboard shows real-time status updates, progress notes from your booster, and an estimated completion time.', 'Orders', 6, true),
('Are your boosters verified?', 'Every booster is vetted, tested, and background-checked. We only work with top-tier players who have proven competitive records and clean account histories.', 'Boosters', 7, true),
('Can I contact my booster directly?', 'Yes. Once your order is assigned, you can communicate with your booster through our secure in-app messaging system. Personal contact info is never shared.', 'Boosters', 8, true)
ON CONFLICT DO NOTHING;

-- Banner
INSERT INTO public.banners (title, subtitle, image_url, link, active, sort_order) VALUES
('Season Launch: 20% Off All Ranked Boosts', 'Limited time only. Use code SEASON20 at checkout.', 'https://images.pexels.com/photos/2029363/pexels-photo-2029363.jpeg?auto=compress&cs=tinysrgb&w=1600', '/games', true, 1)
ON CONFLICT DO NOTHING;

-- Default settings
INSERT INTO public.settings (key, value) VALUES
('site_name', '"BoostArena"'::jsonb),
('hero_title', '"Dominate Your Game"'::jsonb),
('hero_subtitle', '"Professional boosting for elite players. Climb ranks, unlock rewards, and play like a pro."'::jsonb),
('stats_orders_completed', '48291'::jsonb),
('stats_happy_customers', '18234'::jsonb),
('stats_active_boosters', '347'::jsonb),
('stats_reviews', '9847'::jsonb),
('newsletter_enabled', 'true'::jsonb),
('contact_email', '"support@boostarena.gg"'::jsonb)
ON CONFLICT (key) DO NOTHING;
