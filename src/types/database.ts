export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type ListingCondition = 'new' | 'like_new' | 'good' | 'fair' | 'not_applicable';
export type ExchangeType = 'sale' | 'trade' | 'free' | 'service';
export type ListingStatus = 'active' | 'reserved' | 'exchanged' | 'archived';
export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'paid'
  | 'payment_failed'
  | 'refund_requested'
  | 'refunded'
  | 'completed'
  | 'cancelled';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  college: string;
  course: string | null;
  graduation_year: number | null;
  campus_location: string | null;
  bio: string | null;
  is_verified: boolean;
  is_banned: boolean;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}

export interface AllowedEmailDomain {
  id: string;
  domain: string;
  college_name: string;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string | null;
  display_order: number;
}

export interface Listing {
  id: string;
  owner_id: string;
  title: string;
  description: string;
  category_id: string;
  condition: ListingCondition;
  exchange_type: ExchangeType;
  price: number;
  currency: string;
  campus_location: string;
  status: ListingStatus;
  views_count: number;
  created_at: string;
  updated_at: string;
  // Joins
  owner?: Profile;
  category?: Category;
  images?: ListingImage[];
}

export interface ListingImage {
  id: string;
  listing_id: string;
  storage_path: string;
  display_order: number;
  created_at: string;
}

export interface SavedListing {
  user_id: string;
  listing_id: string;
  created_at: string;
  listing?: Listing;
}

export interface Conversation {
  id: string;
  listing_id: string | null;
  created_at: string;
  updated_at: string;
  listing?: Listing;
  members?: ConversationMember[];
  last_message?: Message;
  unread_count?: number;
}

export interface ConversationMember {
  conversation_id: string;
  user_id: string;
  last_read_at: string;
  joined_at: string;
  profile?: Profile;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  is_system: boolean;
  created_at: string;
  sender?: Profile;
}

export interface SellerPaymentAccount {
  user_id: string;
  provider: string;
  account_id: string;
  onboarding_completed: boolean;
  payouts_enabled: boolean;
  country: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentOrder {
  id: string;
  listing_id: string;
  buyer_id: string;
  seller_id: string;
  amount_cents: number;
  currency: string;
  status: OrderStatus;
  provider: string;
  session_id: string | null;
  payment_intent_id: string | null;
  created_at: string;
  updated_at: string;
  listing?: Listing;
  buyer?: Profile;
  seller?: Profile;
}

export interface SafetyReport {
  id: string;
  reporter_id: string;
  target_type: 'listing' | 'user' | 'message';
  target_id: string;
  reason: string;
  details: string | null;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
}
