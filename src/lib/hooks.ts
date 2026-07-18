import { useEffect, useState, useCallback } from 'react';
import { supabase } from './supabase';
import type { Game, Service, ServiceOption, Testimonial, Faq, Banner, Coupon } from '../types/database';

export function useGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('games')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) setGames(data as Game[]);
        setLoading(false);
      });
  }, []);

  return { games, loading };
}

export function useGame(slug: string | undefined) {
  const [game, setGame] = useState<Game | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    (async () => {
      const { data: g } = await supabase
        .from('games')
        .select('*')
        .eq('slug', slug)
        .eq('active', true)
        .maybeSingle();
      if (!g) { setLoading(false); return; }
      setGame(g as Game);
      const { data: svcs } = await supabase
        .from('services')
        .select('*')
        .eq('game_id', g.id)
        .eq('active', true)
        .order('sort_order');
      if (svcs) setServices(svcs as Service[]);
      setLoading(false);
    })();
  }, [slug]);

  return { game, services, loading };
}

export function useServiceOptions(serviceId: string | undefined) {
  const [options, setOptions] = useState<ServiceOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!serviceId) { setOptions([]); setLoading(false); return; }
    supabase
      .from('service_options')
      .select('*')
      .eq('service_id', serviceId)
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) setOptions(data as ServiceOption[]);
        setLoading(false);
      });
  }, [serviceId]);

  return { options, loading };
}

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('testimonials')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) setTestimonials(data as Testimonial[]);
        setLoading(false);
      });
  }, []);

  return { testimonials, loading };
}

export function useFaqs() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('faqs')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) setFaqs(data as Faq[]);
        setLoading(false);
      });
  }, []);

  return { faqs, loading };
}

export function useBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('banners')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) setBanners(data as Banner[]);
        setLoading(false);
      });
  }, []);

  return { banners, loading };
}

export function useSettings() {
  const [settings, setSettings] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('settings')
      .select('*')
      .then(({ data, error }) => {
        if (!error && data) {
          const map: Record<string, unknown> = {};
          data.forEach((row: { key: string; value: unknown }) => { map[row.key] = row.value; });
          setSettings(map);
        }
        setLoading(false);
      });
  }, []);

  return { settings, loading };
}

export function useValidateCoupon() {
  const [validating, setValidating] = useState(false);

  const validate = useCallback(async (code: string): Promise<Coupon | null> => {
    if (!code) return null;
    setValidating(true);
    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', code.toUpperCase())
      .eq('active', true)
      .maybeSingle();
    setValidating(false);
    if (error || !data) return null;
    const coupon = data as Coupon;
    if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) return null;
    if (coupon.usage_limit && coupon.used_count >= coupon.usage_limit) return null;
    return coupon;
  }, []);

  return { validate, validating };
}
