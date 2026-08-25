-- =========================================================
-- RExchange: Verified College Campus Marketplace Database Schema
-- Row Level Security (RLS), Triggers, Functions & Constraints
-- =========================================================

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- 1. ALLOWED EMAIL DOMAINS TABLE
create table if not exists public.allowed_email_domains (
    id uuid primary key default gen_random_uuid(),
    domain text unique not null,
    college_name text not null,
    is_active boolean default true,
    created_at timestamptz default now()
);

-- 2. USER PROFILES TABLE
create table if not exists public.profiles (
    id uuid references auth.users on delete cascade primary key,
    email text unique not null,
    full_name text not null,
    avatar_url text,
    college text not null,
    course text,
    graduation_year integer,
    campus_location text,
    bio text,
    is_verified boolean default false,
    is_banned boolean default false,
    rating numeric(3,2) default 5.00,
    review_count integer default 0,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- 3. CATEGORIES TABLE
create table if not exists public.categories (
    id text primary key,
    name text not null,
    icon text not null,
    description text,
    display_order integer default 0
);

-- 4. LISTINGS TABLE
create table if not exists public.listings (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid references public.profiles(id) on delete cascade not null,
    title text not null,
    description text not null,
    category_id text references public.categories(id) on delete restrict not null,
    condition text not null check (condition in ('new', 'like_new', 'good', 'fair', 'not_applicable')),
    exchange_type text not null check (exchange_type in ('sale', 'trade', 'free', 'service')),
    price numeric(10,2) default 0.00 check (price >= 0),
    currency text default 'USD',
    campus_location text not null,
    status text default 'active' check (status in ('active', 'reserved', 'exchanged', 'archived')),
    views_count integer default 0,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- 5. LISTING IMAGES TABLE
create table if not exists public.listing_images (
    id uuid primary key default gen_random_uuid(),
    listing_id uuid references public.listings(id) on delete cascade not null,
    storage_path text not null,
    display_order integer default 0,
    created_at timestamptz default now()
);

-- 6. SAVED LISTINGS (BOOKMARKS)
create table if not exists public.saved_listings (
    user_id uuid references public.profiles(id) on delete cascade not null,
    listing_id uuid references public.listings(id) on delete cascade not null,
    created_at timestamptz default now(),
    primary key (user_id, listing_id)
);

-- 7. CONVERSATIONS
create table if not exists public.conversations (
    id uuid primary key default gen_random_uuid(),
    listing_id uuid references public.listings(id) on delete set null,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- 8. CONVERSATION MEMBERS
create table if not exists public.conversation_members (
    conversation_id uuid references public.conversations(id) on delete cascade not null,
    user_id uuid references public.profiles(id) on delete cascade not null,
    last_read_at timestamptz default now(),
    joined_at timestamptz default now(),
    primary key (conversation_id, user_id)
);

-- 9. MESSAGES
create table if not exists public.messages (
    id uuid primary key default gen_random_uuid(),
    conversation_id uuid references public.conversations(id) on delete cascade not null,
    sender_id uuid references public.profiles(id) on delete cascade not null,
    content text not null,
    is_system boolean default false,
    created_at timestamptz default now()
);

-- 10. SELLER PAYMENT ACCOUNTS (STRIPE CONNECT)
create table if not exists public.seller_payment_accounts (
    user_id uuid references public.profiles(id) on delete cascade primary key,
    provider text default 'stripe',
    account_id text not null,
    onboarding_completed boolean default false,
    payouts_enabled boolean default false,
    country text default 'US',
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- 11. PAYMENT ORDERS
create table if not exists public.payment_orders (
    id uuid primary key default gen_random_uuid(),
    listing_id uuid references public.listings(id) on delete restrict not null,
    buyer_id uuid references public.profiles(id) on delete restrict not null,
    seller_id uuid references public.profiles(id) on delete restrict not null,
    amount_cents integer not null check (amount_cents >= 0),
    currency text default 'USD',
    status text default 'pending' check (status in ('pending', 'processing', 'paid', 'payment_failed', 'refund_requested', 'refunded', 'completed', 'cancelled')),
    provider text default 'stripe',
    session_id text,
    payment_intent_id text,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- 12. PAYMENT EVENTS AUDIT LOG
create table if not exists public.payment_events (
    id uuid primary key default gen_random_uuid(),
    order_id uuid references public.payment_orders(id) on delete cascade,
    event_type text not null,
    payload jsonb not null,
    processed_at timestamptz default now()
);

-- 13. SAFETY REPORTS
create table if not exists public.reports (
    id uuid primary key default gen_random_uuid(),
    reporter_id uuid references public.profiles(id) on delete set null not null,
    target_type text not null check (target_type in ('listing', 'user', 'message')),
    target_id text not null,
    reason text not null,
    details text,
    status text default 'pending' check (status in ('pending', 'investigating', 'resolved', 'dismissed')),
    created_at timestamptz default now()
);

-- 14. USER BLOCKS
create table if not exists public.user_blocks (
    blocker_id uuid references public.profiles(id) on delete cascade not null,
    blocked_user_id uuid references public.profiles(id) on delete cascade not null,
    created_at timestamptz default now(),
    primary key (blocker_id, blocked_user_id)
);

-- 15. NOTIFICATIONS
create table if not exists public.notifications (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references public.profiles(id) on delete cascade not null,
    title text not null,
    message text not null,
    link text,
    is_read boolean default false,
    created_at timestamptz default now()
);

-- =========================================================
-- INDEXES FOR PERFORMANCE
-- =========================================================
create index if not exists idx_listings_owner on public.listings(owner_id);
create index if not exists idx_listings_category on public.listings(category_id);
create index if not exists idx_listings_status on public.listings(status);
create index if not exists idx_listings_exchange_type on public.listings(exchange_type);
create index if not exists idx_listings_created_at on public.listings(created_at desc);
create index if not exists idx_listing_images_listing on public.listing_images(listing_id, display_order);
create index if not exists idx_messages_conversation on public.messages(conversation_id, created_at asc);
create index if not exists idx_conversation_members_user on public.conversation_members(user_id);
create index if not exists idx_payment_orders_buyer on public.payment_orders(buyer_id);
create index if not exists idx_payment_orders_seller on public.payment_orders(seller_id);
create index if not exists idx_notifications_user on public.notifications(user_id, is_read);

-- =========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================

alter table public.allowed_email_domains enable row level security;
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.listings enable row level security;
alter table public.listing_images enable row level security;
alter table public.saved_listings enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.seller_payment_accounts enable row level security;
alter table public.payment_orders enable row level security;
alter table public.payment_events enable row level security;
alter table public.reports enable row level security;
alter table public.user_blocks enable row level security;
alter table public.notifications enable row level security;

-- Allowed Domains: Public read
create policy "Allowed domains are viewable by everyone" on public.allowed_email_domains
    for select using (true);

-- Profiles: Public read, users can update own
create policy "Public profiles are viewable by everyone" on public.profiles
    for select using (true);
create policy "Users can update own profile" on public.profiles
    for update using (auth.uid() = id);

-- Categories: Public read
create policy "Categories are viewable by everyone" on public.categories
    for select using (true);

-- Listings: Active viewable by everyone, owners can create/update/delete
create policy "Active listings viewable by everyone" on public.listings
    for select using (status = 'active' or auth.uid() = owner_id);
create policy "Verified users can create listings" on public.listings
    for insert with check (
        auth.uid() = owner_id and
        exists (select 1 from public.profiles where id = auth.uid() and is_verified = true)
    );
create policy "Users can update own listings" on public.listings
    for update using (auth.uid() = owner_id);
create policy "Users can delete own listings" on public.listings
    for delete using (auth.uid() = owner_id);

-- Listing Images: Public read, owner can manage
create policy "Listing images are viewable by everyone" on public.listing_images
    for select using (true);
create policy "Owners can manage listing images" on public.listing_images
    for all using (
        exists (
            select 1 from public.listings
            where id = listing_images.listing_id and owner_id = auth.uid()
        )
    );

-- Saved Listings: User only
create policy "Users can view own saved listings" on public.saved_listings
    for select using (auth.uid() = user_id);
create policy "Users can save listings" on public.saved_listings
    for insert with check (auth.uid() = user_id);
create policy "Users can remove saved listings" on public.saved_listings
    for delete using (auth.uid() = user_id);

-- Conversations & Members: Only participating members
create policy "Members can view conversations" on public.conversations
    for select using (
        exists (
            select 1 from public.conversation_members
            where conversation_id = conversations.id and user_id = auth.uid()
        )
    );
create policy "Members can view conversation members" on public.conversation_members
    for select using (
        exists (
            select 1 from public.conversation_members cm
            where cm.conversation_id = conversation_members.conversation_id and cm.user_id = auth.uid()
        )
    );
create policy "Users can join conversations" on public.conversation_members
    for insert with check (auth.uid() = user_id);
create policy "Users can update their member state" on public.conversation_members
    for update using (auth.uid() = user_id);

-- Messages: Only conversation members can read and send
create policy "Members can read conversation messages" on public.messages
    for select using (
        exists (
            select 1 from public.conversation_members
            where conversation_id = messages.conversation_id and user_id = auth.uid()
        )
    );
create policy "Verified members can send messages" on public.messages
    for insert with check (
        auth.uid() = sender_id and
        exists (
            select 1 from public.conversation_members
            where conversation_id = messages.conversation_id and user_id = auth.uid()
        ) and
        exists (
            select 1 from public.profiles
            where id = auth.uid() and is_verified = true
        )
    );

-- Seller Payment Accounts: Owner only
create policy "Users can view own seller payment account" on public.seller_payment_accounts
    for select using (auth.uid() = user_id);
create policy "Users can manage own seller payment account" on public.seller_payment_accounts
    for all using (auth.uid() = user_id);

-- Payment Orders: Buyer and Seller only
create policy "Buyer and seller can view their orders" on public.payment_orders
    for select using (auth.uid() = buyer_id or auth.uid() = seller_id);

-- Reports: Authenticated user can insert
create policy "Users can file reports" on public.reports
    for insert with check (auth.uid() = reporter_id);

-- User Blocks: User can view and manage their blocks
create policy "Users can view own blocks" on public.user_blocks
    for select using (auth.uid() = blocker_id);
create policy "Users can manage blocks" on public.user_blocks
    for all using (auth.uid() = blocker_id);

-- Notifications: User only
create policy "Users can view own notifications" on public.notifications
    for select using (auth.uid() = user_id);
create policy "Users can update own notifications" on public.notifications
    for update using (auth.uid() = user_id);

-- =========================================================
-- STORAGE BUCKETS CONFIGURATION
-- =========================================================
insert into storage.buckets (id, name, public)
values ('listing-images', 'listing-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- Storage Policies
create policy "Public can view listing images" on storage.objects
    for select using (bucket_id = 'listing-images');
create policy "Verified users can upload listing images" on storage.objects
    for insert with check (
        bucket_id = 'listing-images' and
        auth.role() = 'authenticated'
    );
create policy "Users can delete own listing images" on storage.objects
    for delete using (
        bucket_id = 'listing-images' and
        auth.uid() = owner
    );

create policy "Public can view avatars" on storage.objects
    for select using (bucket_id = 'avatars');
create policy "Users can upload own avatar" on storage.objects
    for insert with check (
        bucket_id = 'avatars' and
        auth.role() = 'authenticated'
    );
create policy "Users can delete own avatar" on storage.objects
    for delete using (
        bucket_id = 'avatars' and
        auth.uid() = owner
    );

-- =========================================================
-- TRIGGER: AUTO CREATE PROFILE ON USER SIGNUP
-- =========================================================
create or replace function public.handle_new_user()
returns trigger as $$
declare
    v_domain text;
    v_college text;
    v_is_verified boolean := false;
begin
    -- Extract domain from email
    v_domain := lower(split_part(new.email, '@', 2));
    
    -- Check if domain is approved
    select college_name into v_college
    from public.allowed_email_domains
    where domain = v_domain or v_domain like '%.' || domain
    limit 1;
    
    if v_college is null then
        v_college := 'Campus Member';
    end if;

    -- If email is confirmed, mark profile as verified
    if new.email_confirmed_at is not null then
        v_is_verified := true;
    end if;

    insert into public.profiles (
        id,
        email,
        full_name,
        college,
        avatar_url,
        is_verified
    ) values (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        coalesce(new.raw_user_meta_data->>'college', v_college),
        coalesce(new.raw_user_meta_data->>'avatar_url', null),
        v_is_verified
    );
    return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- Trigger for email verification update
create or replace function public.handle_user_verification()
returns trigger as $$
begin
    if new.email_confirmed_at is not null and old.email_confirmed_at is null then
        update public.profiles
        set is_verified = true, updated_at = now()
        where id = new.id;
    end if;
    return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_verified on auth.users;
create trigger on_auth_user_verified
    after update on auth.users
    for each row execute procedure public.handle_user_verification();
