'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, MapPin, AlertCircle, ArrowRight } from 'lucide-react';

export default function SafetyGuidanceBanner() {
  return (
    <div className="bg-surface-container-high border border-outline-variant/40 rounded-3xl p-6 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 shadow-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-headline font-extrabold text-base text-on-surface">
              Safe Campus Trading Protocol
            </h4>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed max-w-xl">
              Always meet in well-lit public campus locations (e.g. Student Union, Library, Campus Quad) during daylight hours. Never share payment passwords, personal credit card numbers, or off-platform wiring requests.
            </p>
          </div>
        </div>

        <Link
          href="/safety"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface text-primary font-headline font-bold text-xs shadow-sm hover:shadow hover:bg-primary hover:text-on-primary transition-all shrink-0 self-start md:self-auto"
        >
          <span>Campus Safety Guide</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
