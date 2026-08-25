'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ShieldCheck, CreditCard, Lock, CheckCircle2, XCircle } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

function MockCheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { success, error } = useToast();

  const orderId = searchParams.get('orderId') || 'MOCK_ORD_1';
  const amountCents = Number(searchParams.get('amount') || '2500');
  const title = searchParams.get('title') || 'Campus Item';
  const returnUrl = searchParams.get('return') || '/checkout/success';
  const cancelUrl = searchParams.get('cancel') || '/browse';

  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('123');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSimulatePayment = async (status: 'success' | 'fail') => {
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 800));

    if (status === 'success') {
      success('Payment Authorized', `Mock order #${orderId} paid successfully.`);
      router.push(returnUrl);
    } else {
      error('Payment Declined', 'Simulated card error. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/40 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
          <div className="flex items-center gap-2 text-xs font-headline font-bold text-primary">
            <Lock className="w-4 h-4" />
            <span>Stripe Payment Element (Test Environment)</span>
          </div>
          <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">
            Mock Provider
          </span>
        </div>

        <div>
          <h2 className="font-headline font-extrabold text-xl text-on-surface">Confirm Payment</h2>
          <p className="text-xs text-on-surface-variant mt-0.5">Item: {title}</p>
          <div className="mt-4 p-4 bg-surface rounded-2xl flex justify-between items-center">
            <span className="text-sm font-semibold text-on-surface">Total Charge</span>
            <span className="font-display text-3xl text-primary">₹{(amountCents / 100).toFixed(2)}</span>
          </div>
        </div>

        {/* Mock Card Form */}
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-headline font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Card Number
            </label>
            <div className="relative">
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-mono text-on-surface focus:outline-none focus:border-primary"
              />
              <CreditCard className="w-4 h-4 text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-headline font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                Expiry
              </label>
              <input
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-mono text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] font-headline font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                CVC
              </label>
              <input
                type="text"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                className="w-full bg-surface border border-outline-variant/40 rounded-xl px-4 py-2.5 text-sm font-mono text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2 pt-2">
          <button
            onClick={() => handleSimulatePayment('success')}
            disabled={isProcessing}
            className="w-full py-4 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isProcessing ? 'Authorizing...' : 'Authorize Test Payment (₹' + (amountCents / 100).toFixed(2) + ')'}</span>
          </button>

          <button
            onClick={() => handleSimulatePayment('fail')}
            disabled={isProcessing}
            className="w-full py-2.5 rounded-full bg-surface hover:bg-error-container/30 text-error font-headline font-bold text-xs transition-all flex items-center justify-center gap-2"
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>Simulate Card Decline / Failure</span>
          </button>

          <button
            onClick={() => router.push(cancelUrl)}
            className="w-full py-2 text-center text-xs text-on-surface-variant hover:text-on-surface"
          >
            Cancel & Return
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MockCheckoutPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-20 text-center text-sm font-headline">Loading payment...</div>}>
      <MockCheckoutContent />
    </Suspense>
  );
}
