'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Heart, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/30 text-on-surface pt-16 pb-12 mt-24">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-outline-variant/30">
          {/* Brand & Manifesto */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-display text-2xl">
                S
              </div>
              <span className="font-display text-3xl text-primary tracking-tight">StudentSwap</span>
            </Link>
            <p className="font-body text-sm text-on-surface-variant max-w-sm leading-relaxed">
              The modern events, clubs, career opportunities, and circular student network exclusively for SRM University students across all campuses.
            </p>
            <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-full border border-outline-variant/40 text-xs font-headline font-bold text-primary shadow-sm">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>SRM University Domain Verified Network</span>
            </div>
          </div>

          {/* Events & Campus Life Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-headline font-bold text-sm uppercase tracking-wider text-primary">Campus Life</h4>
            <ul className="space-y-2 text-sm text-on-surface-variant font-medium">
              <li>
                <Link href="/events" className="hover:text-primary transition-colors flex items-center gap-1">
                  Upcoming Events <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/clubs" className="hover:text-primary transition-colors flex items-center gap-1">
                  Student Clubs (50+) <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-primary transition-colors flex items-center gap-1">
                  Campus News &amp; Updates <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplace & Safety */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-headline font-bold text-sm uppercase tracking-wider text-primary">Marketplace</h4>
            <ul className="space-y-2 text-sm text-on-surface-variant font-medium">
              <li>
                <Link href="/browse" className="hover:text-primary transition-colors">
                  Campus Exchange
                </Link>
              </li>
              <li>
                <Link href="/listings/new" className="hover:text-primary transition-colors">
                  Post Listing
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-primary transition-colors">
                  Safe Meetup Spots
                </Link>
              </li>
              <li>
                <Link href="/guidelines" className="hover:text-primary transition-colors">
                  Community Rules
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial Callout */}
          <div className="md:col-span-3 bg-surface p-6 rounded-3xl border border-outline-variant/40 space-y-3">
            <div className="flex items-center gap-2 text-secondary font-headline font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Campus Community</span>
            </div>
            <h5 className="font-headline font-extrabold text-base text-on-surface leading-snug">
              Connecting over 50,000 SRMites across all campuses.
            </h5>
            <p className="text-xs text-on-surface-variant">
              From competitive coding hackathons to sustainable textbook sharing, discover your student community.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-on-surface-variant">
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
            <span>for verified SRM student communities.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/guidelines" className="hover:underline">
              Terms of Exchange
            </Link>
            <Link href="/safety" className="hover:underline">
              Privacy & Campus Policy
            </Link>
            <span>© {new Date().getFullYear()} Studentswap. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
