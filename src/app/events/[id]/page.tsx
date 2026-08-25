'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  Building,
  ShieldCheck,
  Bookmark,
  Share2,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Trophy,
  Mail,
  Phone,
  HelpCircle,
  Users,
  AlertCircle
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { useToast } from '@/context/ToastContext';
import EventRegistrationModal from '@/components/events/EventRegistrationModal';
import EventCard from '@/components/events/EventCard';

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;
  const { getEventById, isEventSaved, toggleSaveEvent, isEventRegistered, events } = useEvents();
  const { success } = useToast();

  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const event = getEventById(eventId);

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-error mx-auto" />
        <h1 className="font-display text-4xl text-on-surface">Event Not Found</h1>
        <p className="text-sm text-on-surface-variant">
          The requested SRM event does not exist or may have been updated.
        </p>
        <Link
          href="/events"
          className="inline-flex items-center gap-2 bg-primary text-on-primary font-headline font-bold text-xs px-6 py-3 rounded-full shadow"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Events</span>
        </Link>
      </div>
    );
  }

  const isSaved = isEventSaved(event.id);
  const isRegistered = isEventRegistered(event.id);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      success('Link Copied!', 'Event share link copied to clipboard.');
    }
  };

  const relatedEvents = events
    .filter((e) => e.id !== event.id && (e.category === event.category || e.tags.some((t) => event.tags.includes(t))))
    .slice(0, 3);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 space-y-10">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Events Directory</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-headline font-bold px-4 py-2 rounded-full border border-outline-variant/30 transition-colors shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => toggleSaveEvent(event.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-headline font-bold border transition-colors shadow-sm ${
              isSaved
                ? 'bg-secondary text-on-secondary border-secondary'
                : 'bg-surface-container hover:bg-surface-container-high text-on-surface border-outline-variant/30'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save Event'}</span>
          </button>
        </div>
      </div>

      {/* Hero Banner & Core Event Information */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols: Banner Image, Description, Rules, Prizes */}
        <div className="lg:col-span-8 space-y-8">
          {/* Banner Container */}
          <div className="relative aspect-[16/9] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-outline-variant/30 bg-surface-container">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Floating Tags on Banner */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-primary text-on-primary text-xs font-headline font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {event.category}
                </span>
                {event.isVerified ? (
                  <span className="bg-surface/90 backdrop-blur-sm text-primary text-xs font-headline font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified SRM Event
                  </span>
                ) : (
                  <span className="bg-surface/90 backdrop-blur-sm text-on-surface-variant text-xs font-headline font-bold px-3 py-1 rounded-full">
                    Sample / To be verified
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase leading-tight">
                {event.title}
              </h1>
            </div>
          </div>

          {/* Description */}
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-4 shadow-sm">
            <h2 className="font-headline font-extrabold text-xl text-on-surface">
              Event Overview
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {event.fullDescription || event.description}
            </p>

            <div className="pt-3 border-t border-outline-variant/20 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-on-surface-variant">Tags:</span>
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-surface px-3 py-1 rounded-full text-xs font-headline font-bold text-primary border border-outline-variant/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Rules & Guidelines */}
          {event.rules && event.rules.length > 0 && (
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-[2.5rem] border border-outline-variant/30 space-y-4 shadow-sm">
              <h2 className="font-headline font-extrabold text-xl text-on-surface flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-secondary" />
                <span>Guidelines &amp; Contest Rules</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-on-surface-variant">
                {event.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-bold text-primary">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Prizes (Only if verified) */}
          {event.prizes && event.prizes.length > 0 && (
            <div className="bg-tertiary-container/20 border border-tertiary/30 p-6 sm:p-8 rounded-[2.5rem] space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-tertiary">
                <Trophy className="w-6 h-6" />
                <h2 className="font-headline font-extrabold text-xl text-on-surface">
                  Prizes &amp; Rewards (Verified)
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.prizes.map((pz, idx) => (
                  <div
                    key={idx}
                    className="bg-surface p-4 rounded-2xl border border-outline-variant/20 shadow-sm"
                  >
                    <p className="text-xs font-headline font-extrabold text-primary uppercase">
                      {pz.rank}
                    </p>
                    <p className="text-sm font-bold text-on-surface mt-0.5">{pz.reward}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right 4 Cols: Sticky Registration Card, Logistics, Organizer Info */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Action Box */}
          <div className="bg-surface-container-low p-6 sm:p-7 rounded-[2.5rem] border border-outline-variant/30 shadow-xl space-y-5">
            <div className="space-y-1">
              <span className="text-[11px] font-headline font-extrabold uppercase tracking-wider text-secondary">
                Registration Status
              </span>
              <div className="flex items-center justify-between">
                <span className="text-lg font-headline font-extrabold text-on-surface capitalize">
                  {event.status.replace('_', ' ')}
                </span>
                {event.registeredCount && (
                  <span className="text-xs font-bold text-on-surface-variant flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-primary" />
                    <span>{event.registeredCount} registered</span>
                  </span>
                )}
              </div>
            </div>

            {/* Registration CTA Button */}
            <button
              type="button"
              onClick={() => setIsRegisterOpen(true)}
              className={`w-full py-4 rounded-full font-headline font-extrabold text-sm shadow-xl transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 ${
                isRegistered
                  ? 'bg-tertiary-container text-on-tertiary-container'
                  : 'bg-primary hover:bg-primary/90 text-on-primary'
              }`}
            >
              {isRegistered ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>You Are Registered! (View Pass)</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Register for Event</span>
                </>
              )}
            </button>

            {/* Logistics Breakdown */}
            <div className="pt-4 border-t border-outline-variant/20 space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Date</p>
                  <p className="text-on-surface-variant">{event.date}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Time Schedule</p>
                  <p className="text-on-surface-variant">{event.time}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Campus Venue</p>
                  <p className="text-on-surface-variant">{event.venue}</p>
                  <p className="text-[11px] text-secondary font-semibold">{event.campus}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building className="w-4 h-4 text-outline shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-on-surface">Organizer / Club</p>
                  <p className="text-on-surface-variant">{event.organizer}</p>
                </div>
              </div>
            </div>

            {/* Eligibility Note */}
            <div className="pt-3 border-t border-outline-variant/20">
              <p className="text-xs text-on-surface-variant">
                <strong>Eligibility:</strong> {event.eligibility}
              </p>
            </div>
          </div>

          {/* Contact Information (If verified) */}
          <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30 space-y-3 text-xs">
            <h3 className="font-headline font-bold text-xs uppercase tracking-wider text-secondary">
              Organizer Contact
            </h3>
            {event.contactEmail && (
              <p className="flex items-center gap-2 text-on-surface">
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <a href={`mailto:${event.contactEmail}`} className="hover:underline truncate">
                  {event.contactEmail}
                </a>
              </p>
            )}
            {event.contactPhone && (
              <p className="flex items-center gap-2 text-on-surface">
                <Phone className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>{event.contactPhone}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related Events Section */}
      {relatedEvents.length > 0 && (
        <section className="pt-12 border-t border-outline-variant/30 space-y-6">
          <h2 className="font-display text-3xl text-on-surface uppercase">
            More Events You Might Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedEvents.map((rel) => (
              <EventCard key={rel.id} event={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Registration Modal */}
      <EventRegistrationModal
        event={event}
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </div>
  );
}
