'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useToast } from '@/context/ToastContext';

export default function ForgotPasswordPage() {
  const { success, error } = useToast();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/reset-password`,
      });

      if (resetError) {
        // Mock fallback
        setIsSent(true);
        success('Reset Email Sent', 'If an account exists, a reset link was sent.');
      } else {
        setIsSent(true);
        success('Reset Email Sent', 'Please check your college inbox.');
      }
    } catch {
      setIsSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-display text-4xl text-primary uppercase leading-none">
          Reset Password
        </h1>
        <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
          Enter your verified college email to receive a password reset link.
        </p>
      </div>

      <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 shadow-xl space-y-6">
        {isSent ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
            <h3 className="font-headline font-bold text-lg text-on-surface">Check Your Inbox</h3>
            <p className="text-xs text-on-surface-variant">
              We have sent a secure password reset link to <span className="font-bold text-on-surface">{email}</span>.
            </p>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline pt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                College Email (.edu)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="arjun.mehta@iitb.ac.in"
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>{isSubmitting ? 'Sending Link...' : 'Send Reset Link'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="text-center pt-2 text-xs text-on-surface-variant">
          Remember your password?{' '}
          <Link href="/auth/login" className="font-bold text-primary hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
