import { createClient } from '@supabase/supabase-js';
import type { Session, User } from '@supabase/supabase-js';
import type { ActivityLog, Announcement, Banner, ContactMessage, Coupon, Faq, Game, Notification, Order, Profile, Review, Service, ServiceOption, SupportTicket, Testimonial, TicketMessage, WishlistItem } from '../types/database';

type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

type TableMap = {
  profiles: Profile;
  games: Game;
  services: Service;
  service_options: ServiceOption;
  orders: Order;
  reviews: Review;
  coupons: Coupon;
  support_tickets: SupportTicket;
  ticket_messages: TicketMessage;
  notifications: Notification;
  announcements: Announcement;
  faqs: Faq;
  testimonials: Testimonial;
  banners: Banner;
  contact_messages: ContactMessage;
  activity_logs: ActivityLog;
  wishlists: WishlistItem;
  settings: { key: string; value: Json };
};

type TableName = keyof TableMap;

type ListResponse<Row> = { data: Row[]; error: { message: string } | null; count?: number | null };
type SingleResponse<Row> = { data: Row; error: { message: string } | null };
type MaybeSingleResponse<Row> = { data: Row | null; error: { message: string } | null };

interface QueryBuilder<Row> extends PromiseLike<ListResponse<Row>> {
  select: (...args: unknown[]) => QueryBuilder<Row>;
  eq: (...args: unknown[]) => QueryBuilder<Row>;
  order: (...args: unknown[]) => QueryBuilder<Row>;
  limit: (...args: unknown[]) => QueryBuilder<Row>;
  insert: (...args: unknown[]) => QueryBuilder<Row>;
  update: (...args: unknown[]) => QueryBuilder<Row>;
  upsert: (...args: unknown[]) => QueryBuilder<Row>;
  delete: (...args: unknown[]) => QueryBuilder<Row>;
  single: () => Promise<SingleResponse<Row>>;
  maybeSingle: () => Promise<MaybeSingleResponse<Row>>;
}

interface AppSupabaseClient {
  auth: {
    getSession: () => Promise<{ data: { session: Session | null } }>;
    onAuthStateChange: (listener: (event: string, session: Session | null) => void) => {
      data: { subscription: { unsubscribe: () => void } };
    };
    signInWithPassword: (args: { email: string; password: string }) => Promise<{ data: { session: Session | null } | null; error: { message: string } | null }>;
    signUp: (args: { email: string; password: string; options?: { data?: { display_name?: string } } }) => Promise<{ data: { user: User | null } | null; error: { message: string } | null }>;
    signOut: () => Promise<{ error: { message: string } | null }>;
    resetPasswordForEmail: (...args: any[]) => Promise<{ error: { message: string } | null }>;
    updateUser: (...args: any[]) => Promise<{ error: { message: string } | null }>;
  };
  from: <T extends TableName>(table: T) => QueryBuilder<TableMap[T]>;
}

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Add them to .env in the app root to use the real Supabase backend.');
}

export const supabase = createClient(url, anonKey) as unknown as AppSupabaseClient;
