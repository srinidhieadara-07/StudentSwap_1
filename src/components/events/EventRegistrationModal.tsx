'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, ShieldCheck, CheckCircle2, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { SRMEvent } from '@/types/events';
import { useEvents } from '@/context/EventsContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import Link from 'next/link';

interface EventRegistrationModalProps {
  event: SRMEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EventRegistrationModal({
  event,
  isOpen,
  onClose,
}: EventRegistrationModalProps) {
  const { registerForEvent, isEventRegistered } = useEvents();
  const { user } = useAuth();
  const { success, error: toastError } = useToast();

  const [studentId, setStudentId] = useState('RA2311003010123');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [year, setYear] = useState('3rd Year');
  const [teamName, setTeamName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !event) return null;

  const isAlreadyRegistered = isEventRegistered(event.id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toastError('Sign In Required', 'Please sign in with your SRM University email to register for events.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await registerForEvent({
        eventId: event.id,
        studentId: studentId.trim() || 'SRM-STUDENT',
        studentName: user.full_name,
        studentEmail: user.email,
        department,
        year,
      });

      if (res.success) {
        setIsSuccess(true);
        success('Registration Confirmed! 🎉', res.message);
      } else {
        toastError('Registration Notice', res.message);
      }
    } catch {
      toastError('Error', 'Unable to complete event registration.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-surface border border-outline-variant/40 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSuccess ? (
            <div className="space-y-5 overflow-y-auto pr-1">
              <div>
                <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-[11px] font-headline font-bold uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified SRM Student Registration</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-on-surface leading-tight">
                  {event.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-secondary" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-tertiary" /> {event.venue}
                  </span>
                </div>
              </div>

              {!user ? (
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 text-center space-y-3">
                  <AlertCircle className="w-8 h-8 text-primary mx-auto" />
                  <p className="text-xs text-on-surface-variant">
                    Event registration is exclusive to verified SRM University students. Please sign in with your SRM email.
                  </p>
                  <Link
                    href="/auth/login"
                    onClick={onClose}
                    className="inline-block bg-primary text-on-primary font-headline font-bold text-xs px-6 py-2.5 rounded-full shadow hover:bg-primary/90 transition-colors"
                  >
                    Sign In with SRM Email
                  </Link>
                </div>
              ) : isAlreadyRegistered ? (
                <div className="bg-tertiary-container/30 border border-tertiary/20 rounded-2xl p-5 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-tertiary mx-auto" />
                  <h3 className="font-headline font-bold text-sm text-on-surface">
                    Already Registered!
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    You have already claimed your spot for this event. Your pass is available in your Student Dashboard.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/dashboard"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 bg-primary text-on-primary text-xs font-headline font-bold px-5 py-2.5 rounded-full shadow"
                    >
                      View Student Dashboard
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Verified Student Info Preview */}
                  <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/30 text-xs space-y-1">
                    <div className="flex justify-between font-headline">
                      <span className="text-on-surface-variant">Registered Student:</span>
                      <span className="font-bold text-on-surface">{user.full_name}</span>
                    </div>
                    <div className="flex justify-between font-headline">
                      <span className="text-on-surface-variant">Email Address:</span>
                      <span className="font-bold text-primary">{user.email}</span>
                    </div>
                    <div className="flex justify-between font-headline">
                      <span className="text-on-surface-variant">Campus:</span>
                      <span className="font-bold text-secondary">{user.college}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                      SRM Registration / NetID Number <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="e.g. RA2311003010123"
                      className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                        Department
                      </label>
                      <input
                        type="text"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        placeholder="e.g. CSE, IT, ECE, Mech"
                        className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                        Current Year
                      </label>
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-3 py-2.5 text-xs font-headline font-bold text-on-surface focus:outline-none focus:border-primary shadow-sm cursor-pointer"
                      >
                        <option value="1st Year">1st Year (Freshman)</option>
                        <option value="2nd Year">2nd Year (Sophomore)</option>
                        <option value="3rd Year">3rd Year (Junior)</option>
                        <option value="4th Year">4th Year (Senior)</option>
                        <option value="Postgraduate">Postgraduate (M.Tech/MBA/Ph.D)</option>
                      </select>
                    </div>
                  </div>

                  {event.type === 'hackathon' && (
                    <div className="space-y-1.5">
                      <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                        Team Name (Optional for Solo)
                      </label>
                      <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="e.g. NeuralKnights"
                        className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:opacity-50 mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Confirming Registration...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Confirm Event Registration</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-tertiary-container text-tertiary mx-auto flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-display text-3xl text-primary">Registration Confirmed!</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                You have successfully registered for <strong>{event.title}</strong>. Your entry pass has been synced with your student profile.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <Link
                  href="/dashboard"
                  onClick={onClose}
                  className="bg-primary text-on-primary font-headline font-bold text-xs px-6 py-3 rounded-full shadow hover:bg-primary/90 transition-all"
                >
                  Go to Student Dashboard
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-surface-container text-on-surface font-headline font-bold text-xs px-5 py-3 rounded-full hover:bg-surface-container-high transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
