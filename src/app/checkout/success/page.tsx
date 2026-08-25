'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'ORD-98214';

  return (
    <div className="max-w-xl mx-auto px-margin-mobile md:px-margin-desktop py-20 text-center space-y-6">
      <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary-container mx-auto flex items-center justify-center shadow-lg animate-bounce-subtle">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-headline font-bold uppercase tracking-widest text-primary">
          Order Confirmed • {orderId}
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-none">
          Payment Successful!
        </h1>
        <p className="text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
          Your payment has been secured in campus escrow. The seller has been notified to coordinate pickup with you.
        </p>
      </div>

      {/* Next Steps Box */}
      <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30 text-left space-y-3">
        <h4 className="font-headline font-bold text-sm text-on-surface flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>Next Steps:</span>
        </h4>
        <ul className="text-xs text-on-surface-variant space-y-2 leading-relaxed">
          <li>1. Open your Campus Inbox to confirm your meetup time with the seller.</li>
          <li>2. Meet at the agreed upon public campus location.</li>
          <li>3. Inspect the item in person to verify condition.</li>
        </ul>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          href="/inbox"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-on-primary font-headline font-bold text-sm shadow-xl hover:bg-primary/90 transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Go to Inbox & Chat</span>
        </Link>
        <Link
          href="/browse"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-surface text-on-surface font-headline font-bold text-sm border border-outline-variant/40 hover:bg-surface-container transition-all"
        >
          <span>Continue Browsing</span>
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="max-w-xl mx-auto py-20 text-center text-sm font-headline">Loading confirmation...</div>}>
      <CheckoutSuccessContent />
    </Suspense>
  );
}
