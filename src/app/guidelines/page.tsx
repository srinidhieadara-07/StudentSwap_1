'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, AlertTriangle, XCircle, Heart, ArrowLeft } from 'lucide-react';

export default function GuidelinesPage() {
  return (
    <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-12 space-y-10">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <span className="text-xs font-headline font-bold text-primary">Studentswap Code of Conduct</span>
      </div>

      <div className="space-y-3">
        <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-secondary block">
          Trust & Community
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Campus Community Guidelines
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          Studentswap exists to build a cooperative, sustainable, and transparent campus sharing culture. Every member is a verified university student.
        </p>
      </div>

      <div className="space-y-8">
        {/* Do's */}
        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-4">
          <div className="flex items-center gap-3 text-primary">
            <CheckCircle2 className="w-6 h-6" />
            <h2 className="font-headline font-extrabold text-xl text-on-surface">Community Expectations</h2>
          </div>
          <ul className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="font-bold text-primary">•</span>
              <span><strong>Accurate Representation:</strong> Clearly photograph and describe item condition, edition, highlighting, or cosmetic flaws.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-primary">•</span>
              <span><strong>Respectful Communication:</strong> Treat peers with promptness, kindness, and respect in real-time messages.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-primary">•</span>
              <span><strong>Punctual Campus Meetups:</strong> Arrive on time at agreed campus public meeting locations. Notify the other student if delayed.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-primary">•</span>
              <span><strong>Circular Economy First:</strong> Prioritize gifting and fair peer trades before throwing away viable textbooks, notes, or electronics.</span>
            </li>
          </ul>
        </div>

        {/* Prohibited Items */}
        <div className="bg-error-container/20 p-8 rounded-[2.5rem] border border-error/20 space-y-4">
          <div className="flex items-center gap-3 text-error">
            <XCircle className="w-6 h-6" />
            <h2 className="font-headline font-extrabold text-xl text-on-surface">Prohibited Items & Activities</h2>
          </div>
          <ul className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="font-bold text-error">•</span>
              <span>Weapons, firearms, fireworks, or hazardous chemicals of any kind.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-error">•</span>
              <span>Alcohol, tobacco, vaping devices, or controlled substances.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-error">•</span>
              <span>Academic dishonesty materials (e.g. active exam answer keys or paid surrogate test-taking).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-error">•</span>
              <span>Off-platform payment scams or gift card requests.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
