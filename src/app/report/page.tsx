'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldAlert, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function StandaloneReportPage() {
  const { success, error } = useToast();
  const [targetType, setTargetType] = useState<'listing' | 'user' | 'message'>('listing');
  const [targetIdentifier, setTargetIdentifier] = useState('');
  const [reason, setReason] = useState('prohibited_item');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetIdentifier.trim()) {
      error('Missing Information', 'Please provide the listing title or user name.');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setIsSubmitted(true);
      success('Report Logged', 'Moderators have been notified.');
    } catch {
      error('Failed to submit report', 'Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-margin-mobile md:px-margin-desktop py-12 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href="/safety"
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Safety Guide
        </Link>
        <span className="text-xs font-headline font-bold text-error">Confidential Report</span>
      </div>

      <div>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Report an Issue
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Help us maintain a secure, verified college marketplace. Reports are reviewed promptly by campus moderation.
        </p>
      </div>

      <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 shadow-sm">
        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary-container/40 text-primary mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-headline font-extrabold text-2xl text-on-surface">Report Submitted</h3>
            <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
              Thank you for keeping our college network safe. Our team is investigating your report.
            </p>
            <div className="pt-4">
              <Link
                href="/browse"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-headline font-bold text-xs shadow-md"
              >
                Return to Marketplace
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                What are you reporting?
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'listing', label: 'Listing Item' },
                  { id: 'user', label: 'Student User' },
                  { id: 'message', label: 'Chat Message' },
                ].map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setTargetType(t.id as any)}
                    className={`py-3 rounded-2xl text-xs font-headline font-bold border transition-colors ${
                      targetType === t.id
                        ? 'bg-primary text-on-primary border-primary shadow-sm'
                        : 'bg-surface border-outline-variant/30 text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Target Listing Title / Student Name
              </label>
              <input
                type="text"
                required
                value={targetIdentifier}
                onChange={(e) => setTargetIdentifier(e.target.value)}
                placeholder="e.g. Calculus 9th Edition or user @sarah.miller"
                className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Violation Reason
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                <option value="prohibited_item">Prohibited / Illegal Campus Item</option>
                <option value="scam_fraud">Scam, Fraud, or Suspicious Behavior</option>
                <option value="harassment">Harassment or Inappropriate Messages</option>
                <option value="inaccurate_misleading">Inaccurate, Broken, or Misleading Item</option>
                <option value="safety_concern">Safety or Security Concern</option>
                <option value="other">Other Policy Violation</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Details & Description
              </label>
              <textarea
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Please describe what happened in detail..."
                className="w-full bg-surface border border-outline-variant/40 rounded-2xl p-4 text-sm font-headline text-on-surface focus:outline-none focus:border-primary leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-error hover:bg-error/90 text-white font-headline font-extrabold text-sm shadow-xl transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting Report...' : 'Submit Confidential Report'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
