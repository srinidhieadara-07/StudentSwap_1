'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Mail, Lock, User, ArrowRight, AlertCircle, CheckCircle2, RefreshCw, KeyRound, Edit3, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { isAllowedCollegeEmail } from '@/lib/validation';
import CollegeSearchSelect from '@/components/ui/CollegeSearchSelect';

const RESEND_COOLDOWN_SECONDS = 60;

export default function SignUpPage() {
  const router = useRouter();
  const { signUp, verifyOtpCode } = useAuth();
  const { success, error: toastError } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState('');
  const [gradYear, setGradYear] = useState('2026');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // OTP Verification state
  const [verificationPending, setVerificationPending] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [isResending, setIsResending] = useState(false);

  // Resend Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleCollegeChange = (selectedCollege: string) => {
    setCollege(selectedCollege);
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!college.trim()) {
      setErrorMessage('Please select or specify your SRM University campus.');
      return;
    }

    if (!isAllowedCollegeEmail(email)) {
      setErrorMessage(
        'Please enter your official SRM University student email address (e.g. netid@srmist.edu.in or @srmap.edu.in). Only SRM students can access Studentswap.'
      );
      return;
    }

    if (password && password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await signUp({
        email: email.trim().toLowerCase(),
        password: password || undefined,
        full_name: fullName.trim(),
        college: college.trim(),
        course: course.trim() || undefined,
        graduation_year: Number(gradYear) || 2026,
      });

      if (res.success) {
        success('Verification Code Sent', res.message || `A 6-digit code was sent to ${email}.`);
        setVerificationPending(true);
        setResendCooldown(RESEND_COOLDOWN_SECONDS);
      } else {
        setErrorMessage(res.error || 'Failed to dispatch verification code.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred while sending verification code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanCode = otpCode.replace(/\D/g, '').trim();
    if (cleanCode.length !== 6) {
      setErrorMessage('Please enter the exact 6-digit verification code sent to your email.');
      return;
    }

    setIsVerifying(true);
    try {
      const res = await verifyOtpCode(email.trim().toLowerCase(), cleanCode);
      if (res.success) {
        setVerificationSuccess(true);
        success('Verified Successfully! 🎓', 'Your SRM student email is verified and your account is now active.');
        setTimeout(() => {
          router.push('/browse');
        }, 1500);
      } else {
        setErrorMessage(res.error || 'Invalid or expired 6-digit code. Please check your inbox and try again.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred during verification.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendCode = async () => {
    if (resendCooldown > 0 || isResending) return;

    setErrorMessage(null);
    setIsResending(true);
    try {
      const res = await signUp({
        email: email.trim().toLowerCase(),
        password: password || undefined,
        full_name: fullName.trim(),
        college: college.trim(),
        course: course.trim() || undefined,
        graduation_year: Number(gradYear) || 2026,
      });

      if (res.success) {
        success('Code Resent', `A fresh 6-digit code was sent to ${email}`);
        setResendCooldown(RESEND_COOLDOWN_SECONDS);
        setOtpCode('');
      } else {
        setErrorMessage(res.error || 'Unable to resend verification code right now.');
      }
    } catch {
      toastError('Error', 'Unable to resend code right now.');
    } finally {
      setIsResending(false);
    }
  };

  const handleEditDetails = () => {
    setVerificationPending(false);
    setErrorMessage(null);
    setOtpCode('');
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-headline font-bold mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Verified SRM Student Community</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Join Studentswap
        </h1>
        <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
          Pass it on, find your next. Exclusively for verified SRM University students.
        </p>
      </div>

      <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 shadow-xl space-y-6">
        {errorMessage && (
          <div className="flex items-start gap-2.5 p-3.5 bg-error-container text-error text-xs rounded-2xl font-semibold animate-in fade-in duration-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {!verificationPending ? (
          /* STEP 1: Registration Form */
          <form onSubmit={handleContinue} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Full Name <span className="text-primary">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                />
              </div>
            </div>

            {/* College Selection */}
            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                SRM Campus / Department <span className="text-primary">*</span>
              </label>
              <CollegeSearchSelect
                value={college}
                onChange={handleCollegeChange}
                required
                placeholder="Select your SRM campus (e.g. KTR, Ramapuram, AP)..."
              />
            </div>

            {/* Official College Email */}
            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Official SRM Student Email <span className="text-primary">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. ab1234@srmist.edu.in or student@srmap.edu.in"
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                />
              </div>
              <p className="text-[11px] text-on-surface-variant/80 pl-1">
                We will send an official 6-digit verification code to confirm your SRM email.
              </p>
            </div>

            {/* Major & Grad Year */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8 space-y-1.5">
                <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                  Course / Major
                </label>
                <input
                  type="text"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  placeholder="e.g. Computer Science, Economics, B.Tech"
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                />
              </div>

              <div className="sm:col-span-4 space-y-1.5">
                <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                  Class Of
                </label>
                <input
                  type="number"
                  value={gradYear}
                  min="2020"
                  max="2035"
                  onChange={(e) => setGradYear(e.target.value)}
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Password (Min 8 Characters) <span className="text-primary">*</span>
              </label>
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:opacity-50 mt-4"
              id="signup-submit-btn"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Verification Code...</span>
                </>
              ) : (
                <>
                  <span>Continue & Send Email OTP</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* STEP 2: Real 6-Digit Email OTP Verification */
          <div className="space-y-6 text-center py-2 animate-in fade-in duration-300">
            {verificationSuccess ? (
              <div className="space-y-3 py-6">
                <div className="w-16 h-16 rounded-full bg-tertiary-container text-tertiary mx-auto flex items-center justify-center shadow-lg animate-in zoom-in-75">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl text-primary">Student Account Verified!</h3>
                <p className="text-sm text-on-surface-variant">
                  Welcome to Studentswap! Redirecting you to the marketplace...
                </p>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center shadow-md">
                  <Mail className="w-8 h-8 animate-pulse" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl text-primary">Verify Your Student Email</h3>
                  <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                    We sent a 6-digit one-time verification password to:
                  </p>
                  <p className="font-headline font-bold text-sm text-on-surface bg-surface-container py-1 px-3 rounded-full inline-block">
                    {email}
                  </p>
                  <p className="text-[11px] text-secondary font-semibold">{college}</p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-4 max-w-xs mx-auto pt-2">
                  <div className="space-y-1.5 text-left">
                    <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary text-center">
                      Enter 6-Digit OTP Code
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={6}
                        required
                        autoFocus
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="••••••"
                        className="w-full bg-surface border-2 border-primary rounded-2xl pl-11 pr-4 py-3 text-center text-2xl font-display tracking-[0.35em] text-primary focus:outline-none focus:ring-2 focus:ring-primary/40 shadow-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifying || otpCode.length !== 6}
                    className="w-full py-3.5 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying Code...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm & Activate Account</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Resend Countdown & Edit Details Actions */}
                <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between text-xs text-on-surface-variant max-w-sm mx-auto">
                  <button
                    type="button"
                    disabled={resendCooldown > 0 || isResending}
                    onClick={handleResendCode}
                    className={`font-bold flex items-center gap-1.5 transition-colors ${
                      resendCooldown > 0 ? 'text-on-surface-variant/50 cursor-not-allowed' : 'text-primary hover:underline'
                    }`}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
                    <span>{resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEditDetails}
                    className="text-on-surface-variant hover:text-primary font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Edit Email / Details</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <div className="text-center pt-2 text-xs text-on-surface-variant border-t border-outline-variant/20">
          Already registered and verified?{' '}
          <Link href="/auth/login" className="font-bold text-primary hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
