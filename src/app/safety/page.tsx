'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, MapPin, Sun, Lock, Flag, ArrowLeft, ArrowRight } from 'lucide-react';

export default function SafetyPage() {
  return (
    <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-12 space-y-10">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <Link
          href="/report"
          className="text-xs font-headline font-bold text-error hover:underline flex items-center gap-1"
        >
          <Flag className="w-3.5 h-3.5" /> File a Safety Report
        </Link>
      </div>

      <div className="space-y-3">
        <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-secondary block">
          Student Security First
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Campus Safety Guide
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          Best practices for trading, buying, and gifting goods securely on and around campus.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center font-display text-xl">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="font-headline font-extrabold text-xl text-on-surface">Meet in Public Locations</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Always arrange pickups in busy, well-lit SRM campus spots such as the Central Library ground floor, Tech Park entrance, UB Building lobby, Java Canteen, or TP Ganesan Auditorium quad. Never meet in private off-campus rooms or isolated parking lots.
          </p>
        </div>

        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center font-display text-xl">
            <Sun className="w-6 h-6" />
          </div>
          <h3 className="font-headline font-extrabold text-xl text-on-surface">Transact During Daylight</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Schedule trades between classes or during daytime hours when campus pedestrian foot traffic is active and lighting is optimal.
          </p>
        </div>

        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-display text-xl">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="font-headline font-extrabold text-xl text-on-surface">Secure In-App Payments</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Use Studentswap Stripe Checkout for paid transactions. Never wire money via gift cards or wire transfers, and never share credit card details in message chats.
          </p>
        </div>

        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center font-display text-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-headline font-extrabold text-xl text-on-surface">Inspect Before Leaving</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            Verify textbook edition, plug in electronics to test power, or inspect study notes before completing the transaction.
          </p>
        </div>
      </div>
    </div>
  );
}
