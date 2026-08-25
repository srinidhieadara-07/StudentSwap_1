'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ArrowRight, AlertCircle, KeyRound, CheckCircle2, RefreshCw, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { isAllowedCollegeEmail } from '@/lib/validation';

export default function LoginPage() {
  const router = useRouter();
  const { login, sendEmailOtp, verifyOtpCode } = useAuth();
  const { success, error: toastError } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'password' | 'magic-link'>('password');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // OTP confirmation state for magic link / unverified accounts
  const [isOtpPending, setIsOtpPending] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!isAllowedCollegeEmail(email)) {
      setErrorMessage('Please enter your official SRM University student email address (e.g. netid@srmist.edu.in or @srmap.edu.in).');
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === 'password') {
        const res = await login(email, password);
        if (res.success) {
          success('Welcome Back!', 'Signed into Studentswap SRM campus marketplace.');
          router.push('/browse');
        } else {
          setErrorMessage(res.error || 'Invalid SRM email or password. Please verify your credentials.');
        }
      } else {
        const res = await sendEmailOtp(email);
        if (res.success) {
          success('Verification Code Sent', 'Check your SRM student inbox for the verification link/code.');
          setIsOtpPending(true);
        } else {
          setErrorMessage(res.error || 'Failed to send login code.');
        }
      }
    } catch {
      setErrorMessage('An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!otpCode || otpCode.length < 6) {
      setErrorMessage('Please enter the 6-digit code sent to your email.');
      return;
    }

    setIsVerifying(true);
    try {
      const res = await verifyOtpCode(email, otpCode.trim());
      if (res.success) {
        success('Verified!', 'Welcome back to Studentswap.');
        router.push('/browse');
      } else {
        setErrorMessage(res.error || 'Invalid verification code. Please try again.');
      }
    } catch {
      setErrorMessage('Verification failed.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-full bg-primary text-on-primary font-display text-2xl mx-auto flex items-center justify-center shadow-md">
          S
        </div>
        <h1 className="font-display text-4xl text-primary uppercase leading-none">
          Sign In to Studentswap
        </h1>
        <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
          Verified student exchange platform. Exclusive to SRM University students.
        </p>
      </div>

      <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 shadow-xl space-y-6">
        {/* Toggle Mode */}
        <div className="flex bg-surface-container p-1 rounded-2xl border border-outline-variant/30">
          <button
            type="button"
            onClick={() => {
              setMode('password');
              setIsOtpPending(false);
            }}
            className={`flex-1 py-2 text-xs font-headline font-bold rounded-xl transition-all ${
              mode === 'password'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Password Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('magic-link')}
            className={`flex-1 py-2 text-xs font-headline font-bold rounded-xl transition-all ${
              mode === 'magic-link'
                ? 'bg-surface text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Email Code / Link
          </button>
        </div>

        {errorMessage && (
          <div className="flex items-start gap-2.5 p-3.5 bg-error-container text-error text-xs rounded-2xl font-semibold animate-in fade-in duration-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {!isOtpPending ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Official SRM Student Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.name@srmist.edu.in"
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary shadow-sm"
                />
              </div>
            </div>

            {mode === 'password' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                    Password
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-[11px] font-headline font-semibold text-primary hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:opacity-50 mt-2"
              id="login-submit-btn"
            >
              <span>
                {isSubmitting
                  ? 'Verifying...'
                  : mode === 'password'
                  ? 'Sign In with SRM Account'
                  : 'Send Verification Code'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <p className="text-xs text-on-surface-variant">Enter the 6-digit code sent to:</p>
              <p className="font-bold text-sm text-on-surface">{email}</p>
            </div>

            <div className="space-y-1.5">
              <div className="relative">
                <KeyRound className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  maxLength={6}
                  required
                  autoFocus
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full bg-surface border-2 border-primary rounded-2xl pl-11 pr-4 py-3 text-center text-xl font-display tracking-widest text-primary focus:outline-none shadow-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isVerifying || otpCode.length < 6}
              className="w-full py-3.5 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isVerifying ? 'Signing in...' : 'Confirm Code & Enter'}</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsOtpPending(false)}
                className="text-xs text-on-surface-variant hover:text-primary font-semibold"
              >
                Back to password sign in
              </button>
            </div>
          </form>
        )}

        <div className="text-center pt-2 text-xs text-on-surface-variant border-t border-outline-variant/20">
          New to Studentswap?{' '}
          <Link href="/auth/signup" className="font-bold text-primary hover:underline">
            Create Verified Account
          </Link>
        </div>
      </div>
    </div>
  );
}
