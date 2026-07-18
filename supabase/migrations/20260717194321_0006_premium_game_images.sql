/*
# Update game images with premium hero-quality photos

1. Overview
Replaces game images with high-quality, cinematic Pexels stock photos that
better represent each game's theme and look premium on the homepage.

2. Changes
- Clash Royale: mobile gaming arena battle theme (photo 3784221)
- EA Sports FC 26: football stadium with dramatic lighting (photo 259027)
- Rainbow Six Siege: tactical FPS military theme (photo 3781208)
- Banner updated to cinematic gaming setup (photo 7991219)
*/

UPDATE public.games SET image_url = 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=1400' WHERE slug = 'clash-royale';
UPDATE public.games SET image_url = 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=1400' WHERE slug = 'ea-sports-fc-26';
UPDATE public.games SET image_url = 'https://images.pexels.com/photos/3781208/pexels-photo-3781208.jpeg?auto=compress&cs=tinysrgb&w=1400' WHERE slug = 'rainbow-six-siege';

UPDATE public.banners SET image_url = 'https://images.pexels.com/photos/7991219/pexels-photo-7991219.jpeg?auto=compress&cs=tinysrgb&w=1600' WHERE sort_order = 1;
