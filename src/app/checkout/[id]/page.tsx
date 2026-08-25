'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CreditCard,
  ShieldCheck,
  Lock,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { useListings } from '@/context/ListingsContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const { getListingById } = useListings();
  const { user } = useAuth();
  const { error, success } = useToast();

  const listingId = params.id as string;
  const listing = getListingById(listingId);

  const [isProcessing, setIsProcessing] = useState(false);

  if (!listing) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-display text-3xl text-primary">Item Not Found</h2>
        <Link href="/browse" className="text-xs font-bold text-primary hover:underline">
          Back to Browse
        </Link>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!user) {
      error('Authentication Required', 'Please sign in to complete payment.');
      router.push('/auth/login');
      return;
    }

    setIsProcessing(true);
    try {
      // Call checkout API route
      const res = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: listing.id,
          amountCents: Math.round(listing.price * 100),
          title: listing.title,
          description: listing.description,
          sellerId: listing.owner_id,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to initiate checkout.');
      }

      if (data.checkoutUrl) {
        router.push(data.checkoutUrl);
      } else {
        router.push(`/checkout/success?orderId=${data.orderId || 'mock_123'}&listingId=${listing.id}`);
      }
    } catch (err: any) {
      error('Checkout Error', err.message || 'Unable to process checkout.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-12 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href={`/listings/${listing.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Cancel & Back to Item
        </Link>
        <div className="flex items-center gap-1.5 text-xs font-headline font-bold text-primary">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit Encrypted Campus Checkout</span>
        </div>
      </div>

      <div>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Secure Order Checkout
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Your payment is held safely in escrow until you inspect and receive the item on campus.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left: Item Summary */}
        <div className="md:col-span-7 bg-surface-container-low p-6 sm:p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-6">
          <h3 className="font-headline font-extrabold text-lg text-on-surface">Order Summary</h3>

          <div className="flex items-center gap-4 pb-6 border-b border-outline-variant/20">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-surface-container-high shrink-0">
              {listing.images?.[0]?.storage_path ? (
                <img
                  src={listing.images[0].storage_path}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>
            <div className="min-w-0">
              <h4 className="font-headline font-extrabold text-base text-on-surface truncate">
                {listing.title}
              </h4>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Seller: {listing.owner?.full_name || 'Verified Student'}
              </p>
              <p className="text-xs text-secondary font-semibold mt-1">
                Meetup: {listing.campus_location}
              </p>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-on-surface-variant">
              <span>Item Subtotal</span>
              <span className="font-semibold text-on-surface">₹{listing.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Campus Protection & Platform Fee</span>
              <span className="font-semibold text-tertiary">FREE (₹0.00)</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Meetup Delivery</span>
              <span className="font-semibold text-tertiary">Free On-Campus</span>
            </div>
            <div className="pt-4 border-t border-outline-variant/20 flex justify-between items-baseline font-headline font-extrabold text-xl text-on-surface">
              <span>Total Due</span>
              <span className="font-display text-3xl text-primary">₹{listing.price.toFixed(2)}</span>
            </div>
          </div>

          {/* Campus Policy Disclaimer */}
          <div className="bg-surface p-4 rounded-2xl border border-outline-variant/30 text-xs text-on-surface-variant space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-on-surface">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>Campus Escrow & Buyer Protection</span>
            </div>
            <p className="leading-relaxed">
              Payments are powered by Stripe Connect. Payouts are made directly to the student seller after verified meetup. Availability subject to campus policies and connected account eligibility.
            </p>
          </div>
        </div>

        {/* Right: Payment Action */}
        <div className="md:col-span-5 bg-surface-container-low p-6 sm:p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-6">
          <h3 className="font-headline font-extrabold text-lg text-on-surface">Payment Method</h3>

          <div className="p-4 bg-surface rounded-2xl border border-primary/40 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container/30 text-primary flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <span className="font-headline font-bold text-xs text-on-surface block">
                Stripe Connect Checkout
              </span>
              <span className="text-[11px] text-on-surface-variant">
                Credit / Debit Card / Apple Pay
              </span>
            </div>
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>

          <button
            onClick={handleCheckout}
            disabled={isProcessing}
            className="w-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-base py-4 rounded-full shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            id="proceed-payment-btn"
          >
            <Lock className="w-4 h-4" />
            <span>{isProcessing ? 'Connecting...' : `Pay ₹${listing.price.toFixed(2)}`}</span>
          </button>

          <p className="text-center text-[11px] text-on-surface-variant">
            By clicking Pay, you agree to the Studentswap Campus Guidelines and Safe Meetup Terms.
          </p>
        </div>
      </div>
    </div>
  );
}
