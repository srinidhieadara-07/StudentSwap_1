'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Building,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { supabase } from '@/lib/supabase/client';

export default function SellerPaymentSetupPage() {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [sellerAccount, setSellerAccount] = useState<{
    onboarding_completed: boolean;
    payouts_enabled: boolean;
    account_id?: string;
  } | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);

  // Check genuine seller onboarding status from Supabase / API
  useEffect(() => {
    async function checkSellerStatus() {
      if (!user) {
        setLoadingStatus(false);
        return;
      }

      try {
        const { data, error: fetchError } = await supabase
          .from('seller_payment_accounts')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (!fetchError && data) {
          setSellerAccount({
            onboarding_completed: !!data.onboarding_completed,
            payouts_enabled: !!data.payouts_enabled,
            account_id: data.account_id,
          });
        } else {
          // Check query parameters in URL if returning from Stripe Connect onboarding flow
          const params = new URLSearchParams(window.location.search);
          if (params.get('connected') === 'true') {
            setSellerAccount({
              onboarding_completed: true,
              payouts_enabled: true,
            });
          } else {
            setSellerAccount(null);
          }
        }
      } catch {
        setSellerAccount(null);
      } finally {
        setLoadingStatus(false);
      }
    }

    checkSellerStatus();
  }, [user]);

  const isConnected = !!sellerAccount?.onboarding_completed && !!sellerAccount?.payouts_enabled;

  const handleStartOnboarding = async () => {
    if (!user) return;
    setIsOnboarding(true);
    try {
      const res = await fetch('/api/payments/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          email: user.email,
          college: user.college,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to start onboarding');

      if (data.onboardingUrl) {
        window.location.href = data.onboardingUrl;
      } else {
        setSellerAccount({
          onboarding_completed: true,
          payouts_enabled: true,
        });
        success('Connected Account Active', 'Your seller payout account is ready to receive funds in ₹ INR.');
      }
    } catch (err: any) {
      error('Setup Error', err.message || 'Unable to connect payout account.');
    } finally {
      setIsOnboarding(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-12 space-y-8">
      <div>
        <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1 block">
          Seller & Merchant Tools
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-none">
          Seller Payout Setup
        </h1>
        <p className="text-sm text-on-surface-variant mt-2 max-w-xl">
          Connect your Indian student bank account via Stripe Connect to receive automatic direct deposits in ₹ (INR) whenever you sell textbooks and items on RExchange.
        </p>
      </div>

      {/* Main Status Box */}
      <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-6 shadow-sm">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-outline-variant/20">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center font-display text-2xl shadow-sm">
              <CreditCard className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-headline font-extrabold text-lg text-on-surface">
                  Stripe Connect Account
                </h3>
                {isConnected ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Payouts (Active)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-error-container text-error px-2.5 py-0.5 rounded-full">
                    <AlertCircle className="w-3.5 h-3.5" /> Onboarding Incomplete
                  </span>
                )}
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Linked to: <span className="font-semibold text-on-surface">{user?.email || 'student@college.edu.in'}</span>
              </p>
            </div>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-[11px] text-on-surface-variant block">Payout Currency</span>
            <span className="text-xs font-headline font-bold text-secondary">₹ INR (Direct Bank Deposit)</span>
          </div>
        </div>

        {/* Benefits Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-4 bg-surface rounded-2xl border border-outline-variant/30 space-y-1">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h4 className="font-headline font-bold text-xs text-on-surface">Direct Bank Deposit</h4>
            <p className="text-[11px] text-on-surface-variant">
              Funds transfer directly to your Indian bank account via NEFT/IMPS with zero middleman delays.
            </p>
          </div>

          <div className="p-4 bg-surface rounded-2xl border border-outline-variant/30 space-y-1">
            <Sparkles className="w-5 h-5 text-secondary" />
            <h4 className="font-headline font-bold text-xs text-on-surface">Zero Seller Fees</h4>
            <p className="text-[11px] text-on-surface-variant">
              100% of your listed ₹ price goes directly into your bank account.
            </p>
          </div>

          <div className="p-4 bg-surface rounded-2xl border border-outline-variant/30 space-y-1">
            <HelpCircle className="w-5 h-5 text-tertiary" />
            <h4 className="font-headline font-bold text-xs text-on-surface">Free & Swaps Allowed</h4>
            <p className="text-[11px] text-on-surface-variant">
              You can always list trade and free items without setting up bank payments.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-on-surface-variant">
            Payments are governed by Stripe Connect terms, RBI guidelines, and campus policies.
          </p>

          <button
            onClick={handleStartOnboarding}
            disabled={isOnboarding}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <span>{isOnboarding ? 'Connecting Stripe...' : isConnected ? 'Update Bank Details' : 'Connect Bank for Payouts'}</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
