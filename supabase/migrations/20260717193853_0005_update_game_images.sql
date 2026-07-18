/*
# Update game images with proper gaming-themed photos

1. Overview
Replaces the placeholder images for all three games with verified, working Pexels
stock photos that better match each game's theme.

2. Changes
- Clash Royale: gaming setup with mobile device (photo 4691148)
- EA Sports FC 26: football stadium at night (photo 274506)
- Rainbow Six Siege: tactical/military soldier theme (photo 1142964)
- Banner image updated to match the gaming theme (photo 1298601)
*/

UPDATE public.games SET image_url = 'https://images.pexels.com/photos/4691148/pexels-photo-4691148.jpeg?auto=compress&cs=tinysrgb&w=1200' WHERE slug = 'clash-royale';
UPDATE public.games SET image_url = 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=1200' WHERE slug = 'ea-sports-fc-26';
UPDATE public.games SET image_url = 'https://images.pexels.com/photos/1142964/pexels-photo-1142964.jpeg?auto=compress&cs=tinysrgb&w=1200' WHERE slug = 'rainbow-six-siege';

UPDATE public.banners SET image_url = 'https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=1600' WHERE sort_order = 1;
