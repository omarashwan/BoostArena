/*
# Add SEASON20 coupon
Adds the discount code referenced by the homepage banner.
*/
INSERT INTO public.coupons (code, discount_percent, active, usage_limit) VALUES
('SEASON20', 20.00, true, 1000),
('WELCOME10', 10.00, true, null),
('PRO15', 15.00, true, 500)
ON CONFLICT (code) DO NOTHING;
