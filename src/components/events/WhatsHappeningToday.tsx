'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Clock, MapPin, Calendar, ArrowRight, Eye, CheckCircle2 } from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { SRMEvent } from '@/types/events';

interface WhatsHappeningTodayProps {
  onQuickView: (event: SRMEvent) => void;
  onRegister: (event: SRMEvent) => void;
}

export default function WhatsHappeningToday({ onQuickView, onRegister }: WhatsHappeningTodayProps) {
  const { todayEvents, isEventRegistered } = useEvents();

  return (
    <section className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="bg-gradient-to-r from-primary-container/40 via-surface-container-high/60 to-secondary-container/30 border border-primary/20 rounded-[2.5rem] p-6 sm:p-8 shadow-md relative overflow-hidden">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary text-on-primary flex items-center justify-center shadow-md animate-pulse">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-headline font-extrabold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  Live Today
                </span>
                <span className="text-xs text-on-surface-variant font-medium">SRM University Campus</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase leading-none mt-1">
                What&apos;s Happening Today at SRM
              </h2>
            </div>
          </div>

          <Link
            href="/events?filter=today"
            className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-primary hover:underline self-start sm:self-auto"
          >
            <span>View Day Schedule</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Content */}
        {todayEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            {todayEvents.map((event) => {
              const isRegistered = isEventRegistered(event.id);
              return (
                <div
                  key={event.id}
                  className="bg-surface/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:shadow transition-all group"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="bg-primary text-on-primary text-[10px] font-headline font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        {event.category}
                      </span>
                      <span className="text-xs text-on-surface-variant flex items-center gap-1">
                        <Clock className="w-3 h-3 text-secondary" /> {event.time}
                      </span>
                    </div>

                    <Link href={`/events/${event.id}`}>
                      <h3 className="font-headline font-extrabold text-sm sm:text-base text-on-surface group-hover:text-primary transition-colors truncate">
                        {event.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-on-surface-variant flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-tertiary shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => onQuickView(event)}
                      className="py-2 px-3 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-headline font-bold flex items-center gap-1 transition-colors"
                      title="Quick Preview"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Quick View</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRegister(event)}
                      className={`flex-1 sm:flex-none py-2 px-4 rounded-full text-xs font-headline font-bold transition-all shadow flex items-center justify-center gap-1 ${
                        isRegistered
                          ? 'bg-tertiary-container text-on-tertiary-container'
                          : 'bg-primary hover:bg-primary/90 text-on-primary'
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Registered</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Register</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty state */
          <div className="bg-surface/80 rounded-2xl p-8 text-center border border-outline-variant/30 space-y-2 relative z-10">
            <Calendar className="w-8 h-8 text-on-surface-variant/60 mx-auto" />
            <p className="text-sm font-headline font-bold text-on-surface">
              No events scheduled today. Check upcoming events.
            </p>
            <Link
              href="/events"
              className="inline-flex items-center gap-1 text-xs text-primary font-bold hover:underline"
            >
              Browse Upcoming Events <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
