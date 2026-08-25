# 🎓 StudentSwap - Verified College Campus Marketplace

> **Pass it on. Find your next.**
> A secure, verified full-stack college marketplace built with Next.js, TypeScript, Tailwind CSS, Supabase, and Stripe Connect.
> Designed with warm creative editorial aesthetics inspired by Google Stitch.

---

## 🌟 Highlights & Features

- 🏛️ **Universal College Student Onboarding**: Open to students across all universities & colleges worldwide with a searchable college directory + custom college name entry.
- 🔐 **Real 6-Digit Email OTP Verification**: Built on Supabase Auth email OTP (`signInWithOtp` + `verifyOtp`). Accounts are activated only upon confirming the 6-digit OTP code sent to their official student inbox.
- ⏳ **60s Resend Cooldown & Full Flow Controls**: Protected against duplicate submissions, complete with instant loading states, error boundaries, and "Edit Details" fallback.
- 🔄 **Universal Exchange Formats**: Support for paid sales (in ₹ INR), 1-to-1 item swaps/trades, 100% free giveaways, and peer skill tutoring.
- ⚡ **Real-Time Student Chat**: Instant messaging powered by Supabase Realtime with unread counters, typing indicators, and safety reminders.
- 💳 **Abstracted Payment Layer & Stripe Connect**: Seller onboarding for connected bank accounts, escrow checkout sessions, and cryptographic webhook verification.
- 📸 **Multi-Photo Storage**: Real photo uploads with Supabase Storage buckets (`listing-images`, `avatars`), client file validation (JPEG/PNG/WebP, max 5MB), and owner-only editing policies.
- 🎨 **Warm Editorial Design**: Anton headline typography, Plus Jakarta Sans body, rotating stickers, organic blob cards, and responsive layouts.
- 🛡️ **Campus Trust & Safety**: Confidential report logging, moderation support, and campus safety guides.

---

## 🏗️ Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14+ (App Router), React 18, TypeScript |
| **Styling & UI** | Tailwind CSS, Lucide Icons, Framer Motion |
| **Backend & DB** | Supabase (PostgreSQL with RLS, Auth Email OTP, Storage, Realtime) |
| **Payments** | Abstracted `PaymentProvider` interface + Stripe Connect |
| **Validation** | Zod Schemas + Universal College Email Checking |
| **Testing** | Jest + TypeScript (23 Test Cases) |

---

## 🚀 Quick Start & Local Development

### 1. Installation
```bash
# Clone or navigate to the project directory
cd RExchange

# Install dependencies
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your Supabase project credentials in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Run the Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✉️ Exact Supabase Dashboard Setup for Real 6-Digit Email OTP Delivery

To deliver real 6-digit email OTPs to students' inboxes via Supabase Auth:

### Step 1: Enable Email Provider & OTP in Supabase Dashboard
1. Log in to [Supabase Dashboard](https://supabase.com/dashboard) and open your project.
2. Navigate to **Authentication** $\rightarrow$ **Providers** $\rightarrow$ **Email**.
3. Ensure **Enable Email provider** is turned **ON**.
4. Check **Confirm email** or **Enable Email OTP**.

### Step 2: Configure the 6-Digit OTP Email Template
1. In the Supabase Dashboard, go to **Authentication** $\rightarrow$ **Email Templates**.
2. Select the **Magic Link** (or **Confirm signup**) template.
3. Update the Subject:
   ```text
   Your StudentSwap 6-Digit Verification Code
   ```
4. In the email body, include the `{{ .Token }}` tag to send the 6-digit code directly in the email:
   ```html
   <h2>Welcome to StudentSwap!</h2>
   <p>Your 6-digit student verification code is:</p>
   <h1 style="font-size: 32px; letter-spacing: 6px; color: #a43c12; font-family: monospace;">{{ .Token }}</h1>
   <p>This verification code will expire in 10 minutes.</p>
   <p>Alternatively, click here to verify instantly:</p>
   <p><a href="{{ .ConfirmationURL }}">Verify Student Email Address</a></p>
   ```
5. Click **Save Changes**.

### Step 3: Configure SMTP Provider (for Production Delivery)
1. Go to **Authentication** $\rightarrow$ **Settings** $\rightarrow$ **SMTP Settings**.
2. Toggle **Enable Custom SMTP** to **ON**.
3. Fill in your SMTP provider details (e.g. Resend, SendGrid, Amazon SES, or Postmark).
4. Save settings. All OTP emails will now be delivered to students' real college inboxes.

---

## 🗄️ Supabase Database & Storage Setup

1. **Execute Database Migrations**:
   - Open your project SQL Editor in Supabase.
   - Run the contents of `supabase/migrations/001_initial_schema.sql`.
   - Run the contents of `supabase/seed.sql` to populate initial categories and approved universities.
2. **Verify Storage Buckets**:
   - The migration automatically creates public buckets `listing-images` and `avatars`.
   - Verify upload and delete policies in the Supabase Storage tab.

---

## 💳 Stripe Connect Marketplace Setup

1. Go to your [Stripe Dashboard](https://dashboard.stripe.com).
2. Enable **Stripe Connect** (Express Accounts).
3. Set `NEXT_PUBLIC_PAYMENT_PROVIDER=stripe` in `.env.local`.
4. Add your `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` and `STRIPE_SECRET_KEY`.
5. Set up a Webhook endpoint pointing to `https://your-domain.com/api/payments/webhook` listening for `checkout.session.completed` and `payment_intent.payment_failed`.
6. Add the webhook secret to `STRIPE_WEBHOOK_SECRET`.

*(Note: When running in `mock` mode with `NEXT_PUBLIC_PAYMENT_PROVIDER=mock`, payment simulations work instantly offline for testing without requiring Stripe credentials!)*

---

## 🧪 Running Tests & Build Validation

```bash
# Run unit & integration tests
npm test

# Run code linting
npm run lint

# Build production bundle
npm run build
```
