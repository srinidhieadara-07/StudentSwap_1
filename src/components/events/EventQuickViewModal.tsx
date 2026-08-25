'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, Building, ShieldCheck, Bookmark, ArrowRight, Sparkles } from 'lucide-react';
import { SRMEvent } from '@/types/events';
import { useEvents } from '@/context/EventsContext';
import Link from 'next/link';

interface EventQuickViewModalProps {
  event: SRMEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenRegister: (event: SRMEvent) => void;
}

export default function EventQuickViewModal({
  event,
  isOpen,
  onClose,
  onOpenRegister,
}: EventQuickViewModalProps) {
  const { isEventSaved, toggleSaveEvent, isEventRegistered } = useEvents();

  if (!isOpen || !event) return null;

  const isSaved = isEventSaved(event.id);
  const isRegistered = isEventRegistered(event.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-surface border border-outline-variant/40 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Header Image */}
          <div className="relative h-48 sm:h-60 w-full overflow-hidden bg-surface-container">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />

            {/* Top Bar Actions */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                onClick={() => toggleSaveEvent(event.id)}
                className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow ${
                  isSaved
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface/80 text-on-surface hover:bg-surface'
                }`}
                title={isSaved ? 'Remove Bookmark' : 'Bookmark Event'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-surface/80 hover:bg-surface text-on-surface backdrop-blur-md flex items-center justify-center transition-colors shadow"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Badges */}
            <div className="absolute bottom-3 left-6 flex flex-wrap items-center gap-2">
              <span className="bg-primary text-on-primary text-[11px] font-headline font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                {event.category}
              </span>
              {event.status === 'happening_today' && (
                <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-headline font-bold px-3 py-1 rounded-full animate-pulse shadow">
                  🔥 Happening Today
                </span>
              )}
              {event.isVerified ? (
                <span className="bg-surface/90 backdrop-blur-sm text-primary text-[10px] font-headline font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <ShieldCheck className="w-3 h-3" /> Verified Event
                </span>
              ) : (
                <span className="bg-surface/90 backdrop-blur-sm text-on-surface-variant text-[10px] font-headline font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                  Sample / Community
                </span>
              )}
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface leading-tight">
                {event.title}
              </h2>
              <p className="text-xs text-secondary font-headline font-bold mt-1 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5" /> Organized by {event.organizer}
              </p>
            </div>

            {/* Metadata Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30 text-xs">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-on-surface-variant">Date</p>
                  <p className="font-bold text-on-surface">{event.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-secondary shrink-0" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-on-surface-variant">Time</p>
                  <p className="font-bold text-on-surface">{event.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-tertiary shrink-0" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-on-surface-variant">Venue</p>
                  <p className="font-bold text-on-surface truncate">{event.venue}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-headline font-bold text-xs uppercase tracking-wider text-secondary">
                About this Event
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {event.fullDescription || event.description}
              </p>
            </div>

            {/* Eligibility & Tags */}
            <div className="space-y-2 pt-1">
              <p className="text-xs text-on-surface-variant">
                <strong className="text-on-surface">Eligibility:</strong> {event.eligibility}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {event.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-headline font-semibold bg-surface-container px-2.5 py-0.5 rounded-lg text-on-surface"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/events/${event.id}`}
                onClick={onClose}
                className="text-xs font-headline font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>View Full Page & Rules</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRegister(event);
                  }}
                  className={`px-6 py-3 rounded-full text-xs font-headline font-bold transition-all shadow-md flex items-center gap-2 ${
                    isRegistered
                      ? 'bg-tertiary-container text-on-tertiary-container'
                      : 'bg-primary text-on-primary hover:bg-primary/90 hover:-translate-y-0.5'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isRegistered ? 'Registered (View Pass)' : 'Register Now'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
