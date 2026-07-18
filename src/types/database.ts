export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
  role: UserRole;
  suspended: boolean;
  created_at: string;
  updated_at: string;
}

export interface Game {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  accent_color: string;
  sort_order: number;
  active: boolean;
  created_at: string;
}

export interface Service {
  id: string;
  game_id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string | null;
  base_price: number;
  sort_order: number;
  active: boolean;
  created_at: string;
}

export interface OptionChoice {
  label: string;
  value: string;
  price: number;
}

export interface ServiceOption {
  id: string;
  service_id: string;
  key: string;
  label: string;
  type: 'select' | 'number' | 'checkbox' | 'text';
  choices: { choices: OptionChoice[] } | null;
  required: boolean;
  sort_order: number;
}

export type OrderStatus = 'pending' | 'active' | 'completed' | 'cancelled';
export type Priority = 'standard' | 'priority' | 'express';

export interface Order {
  id: string;
  user_id: string;
  game_id: string;
  service_id: string;
  game_title: string;
  service_name: string;
  options: Record<string, string | boolean>;
  price: number;
  status: OrderStatus;
  priority: Priority;
  express: boolean;
  notes: string | null;
  assigned_booster: string | null;
  eta: string | null;
  coupon_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string | null;
  order_id: string | null;
  game_id: string | null;
  author: string;
  rating: number;
  body: string;
  approved: boolean;
  source: string | null;
  created_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount_percent: number;
  active: boolean;
  expires_at: string | null;
  usage_limit: number | null;
  used_count: number;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  user_id: string;
  subject: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'normal' | 'high';
  created_at: string;
  updated_at: string;
}

export interface TicketMessage {
  id: string;
  ticket_id: string;
  user_id: string | null;
  author_role: 'user' | 'admin';
  body: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  link: string | null;
  read: boolean;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  active: boolean;
  starts_at: string;
  ends_at: string | null;
  created_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  active: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string | null;
  avatar_url: string | null;
  rating: number;
  body: string;
  active: boolean;
  sort_order: number;
  created_at: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string | null;
  link: string | null;
  active: boolean;
  sort_order: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  body: string;
  handled: boolean;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  target: string | null;
  details: Record<string, unknown> | null;
  ip: string | null;
  created_at: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  service_id: string;
  created_at: string;
}

export interface GameWithServices extends Game {
  services?: Service[];
}
