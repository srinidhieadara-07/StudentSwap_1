'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, ShieldAlert, CheckCircle2, Loader2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/context/AuthContext';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: 'listing' | 'user' | 'message';
  targetId: string;
  targetTitle?: string;
}

export default function ReportModal({
  isOpen,
  onClose,
  targetType,
  targetId,
  targetTitle,
}: ReportModalProps) {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [reason, setReason] = useState('prohibited_item');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reasons = [
    { value: 'prohibited_item', label: 'Prohibited / Illegal Campus Item' },
    { value: 'scam_fraud', label: 'Scam, Fraud, or Suspicious Behavior' },
    { value: 'harassment', label: 'Harassment or Inappropriate Messages' },
    { value: 'inaccurate_misleading', label: 'Inaccurate, Broken, or Misleading Item' },
    { value: 'safety_concern', label: 'Safety or Security Concern' },
    { value: 'other', label: 'Other Policy Violation' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reporter_id: user?.id || null,
          target_type: targetType,
          target_id: targetId,
          reason,
          details: details.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit report');

      setSubmitted(true);
      success('Report Submitted', 'Thank you for keeping our student community safe. Our moderation team is reviewing this item.');
      setTimeout(() => {
        setSubmitted(false);
        setDetails('');
        onClose();
      }, 1800);
    } catch (err: any) {
      error('Report Submission Failed', err.message || 'Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-lg bg-surface rounded-3xl shadow-2xl border border-outline-variant/40 p-6 z-10 overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors"
              aria-label="Close report dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-primary-container/40 text-primary mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-headline font-extrabold text-xl text-on-surface">Report Logged</h3>
                <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                  A campus moderator will investigate this report within 12 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-error-container text-error flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline font-extrabold text-lg text-on-surface">
                      Report {targetType === 'listing' ? 'Listing' : targetType === 'user' ? 'Student' : 'Message'}
                    </h3>
                    {targetTitle && (
                      <p className="text-xs text-on-surface-variant truncate max-w-[280px]">
                        Target: {targetTitle}
                      </p>
                    )}
                  </div>
                </div>

                {/* Reason Selection */}
                <div>
                  <label className="block text-xs font-headline font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                    Reason for Report
                  </label>
                  <div className="space-y-2">
                    {reasons.map((r) => (
                      <label
                        key={r.value}
                        className={`flex items-center gap-3 p-3 rounded-2xl border cursor-pointer transition-colors text-xs font-headline font-medium ${
                          reason === r.value
                            ? 'bg-surface-container-high border-primary text-on-surface'
                            : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:bg-surface-container'
                        }`}
                      >
                        <input
                          type="radio"
                          name="reason"
                          value={r.value}
                          checked={reason === r.value}
                          onChange={(e) => setReason(e.target.value)}
                          className="text-primary focus:ring-primary h-4 w-4"
                        />
                        <span>{r.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Additional Details */}
                <div>
                  <label className="block text-xs font-headline font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Additional Context (Optional)
                  </label>
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={3}
                    placeholder="Provide any details or timestamps that will help moderators..."
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl p-3 text-xs text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                  />
                </div>

                {/* Submit Action */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-full text-xs font-headline font-bold text-on-surface-variant hover:bg-surface-variant"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-full bg-error text-white font-headline font-bold text-xs shadow-md hover:bg-error/90 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Submit Report</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
