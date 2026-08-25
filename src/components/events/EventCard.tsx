'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Building, Bookmark, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SRMEvent } from '@/types/events';
import { useEvents } from '@/context/EventsContext';

interface EventCardProps {
  event: SRMEvent;
  onQuickView?: (event: SRMEvent) => void;
  onRegister?: (event: SRMEvent) => void;
}

export default function EventCard({ event, onQuickView, onRegister }: EventCardProps) {
  const { isEventSaved, toggleSaveEvent, isEventRegistered } = useEvents();
  const isSaved = isEventSaved(event.id);
  const isRegistered = isEventRegistered(event.id);

  return (
    <div className="group bg-surface-container-low hover:bg-surface border border-outline-variant/30 hover:border-primary/50 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      {/* Top Banner / Image Area */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-container">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-black/30" />

        {/* Category & Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="bg-primary/90 backdrop-blur-md text-on-primary text-[10px] font-headline font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            {event.category}
          </span>
          {event.status === 'happening_today' && (
            <span className="bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-headline font-bold px-2 py-0.5 rounded-full shadow-sm animate-pulse">
              Happening Today
            </span>
          )}
        </div>

        {/* Bookmark Action */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleSaveEvent(event.id);
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-colors shadow ${
            isSaved
              ? 'bg-secondary text-on-secondary'
              : 'bg-surface/80 text-on-surface hover:bg-surface'
          }`}
          title={isSaved ? 'Remove from Saved' : 'Save Event'}
          aria-label="Save event"
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Verified / Sample Label */}
        <div className="absolute bottom-2.5 left-3.5">
          {event.isVerified ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-headline font-bold text-primary bg-surface/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">
              <ShieldCheck className="w-3 h-3 text-primary" /> Verified
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-headline font-bold text-on-surface-variant bg-surface/90 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">
              Sample / Demo
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Organizer */}
          <p className="text-[11px] font-headline font-bold text-secondary uppercase tracking-wide flex items-center gap-1 truncate">
            <Building className="w-3 h-3 shrink-0" />
            <span className="truncate">{event.organizer}</span>
          </p>

          {/* Title */}
          <Link href={`/events/${event.id}`}>
            <h3 className="font-headline font-extrabold text-base text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">
              {event.title}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Schedule & Venue Meta */}
        <div className="space-y-1.5 pt-2 border-t border-outline-variant/20 text-xs text-on-surface-variant font-medium">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-bold text-on-surface">
              <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>{event.date}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>{event.time}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-on-surface-variant truncate">
            <MapPin className="w-3.5 h-3.5 text-tertiary shrink-0" />
            <span className="truncate text-[11px]">{event.venue}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onRegister ? onRegister(event) : null}
            className={`flex-1 py-2.5 px-3 rounded-full text-xs font-headline font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 ${
              isRegistered
                ? 'bg-tertiary-container text-on-tertiary-container'
                : 'bg-primary hover:bg-primary/90 text-on-primary hover:shadow'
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
                <span>Register Now</span>
              </>
            )}
          </button>

          <Link
            href={`/events/${event.id}`}
            className="py-2.5 px-4 rounded-full bg-surface hover:bg-surface-container border border-outline-variant/40 text-on-surface hover:text-primary text-xs font-headline font-bold transition-colors flex items-center justify-center gap-1 shrink-0"
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
