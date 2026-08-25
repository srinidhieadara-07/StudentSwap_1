'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Calendar,
  Bookmark,
  Sparkles,
  Bell,
  SlidersHorizontal,
  Clock,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PlusCircle,
  LogOut,
  Building,
  Settings,
  ExternalLink
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { useAuth } from '@/context/AuthContext';
import { POPULAR_INTEREST_TAGS } from '@/lib/data/srm-events-data';
import EventCard from '@/components/events/EventCard';
import EventRegistrationModal from '@/components/events/EventRegistrationModal';
import EventQuickViewModal from '@/components/events/EventQuickViewModal';
import { SRMEvent } from '@/types/events';

export default function StudentDashboardPage() {
  const { user, isVerified, logout } = useAuth();
  const {
    registeredEvents,
    savedEventIds,
    events,
    selectedInterests,
    setSelectedInterests,
    recentlyViewedEventIds,
    getRecommendedEvents
  } = useEvents();

  const [activeTab, setActiveTab] = useState<'registered' | 'saved' | 'recommended' | 'interests'>('registered');
  const [quickViewEvent, setQuickViewEvent] = useState<SRMEvent | null>(null);
  const [registerEvent, setRegisterEvent] = useState<SRMEvent | null>(null);

  // Saved events list
  const savedEventsList = events.filter((e) => savedEventIds.has(e.id));

  // Recently viewed events list
  const recentlyViewedList = events.filter((e) => recentlyViewedEventIds.includes(e.id));

  // Recommended events list
  const recommendedList = getRecommendedEvents();

  const toggleInterest = (tag: string) => {
    if (selectedInterests.includes(tag)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter((t) => t !== tag));
      }
    } else {
      setSelectedInterests([...selectedInterests, tag]);
    }
  };

  // Mock Profile Fallback if not logged in
  const currentUser = user || {
    id: 'srm-guest-user',
    full_name: 'SRM Student Member',
    email: 'student@srmist.edu.in',
    college: 'SRM Institute of Science and Technology, Kattankulathur',
    course: 'B.Tech Computer Science & Engineering',
    graduation_year: 2026,
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    bio: 'Passionate student exploring hackathons, clubs, and campus tech events.',
    is_verified: true,
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-10">
      {/* 1. Header Profile Banner */}
      <div className="bg-surface-container-low rounded-[3rem] p-6 sm:p-10 border border-outline-variant/30 shadow-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl overflow-hidden bg-surface-container border-4 border-surface shadow-xl shrink-0">
              <img
                src={currentUser.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
                alt={currentUser.full_name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-3xl sm:text-4xl text-on-surface uppercase leading-none">
                  {currentUser.full_name}
                </h1>
                <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-headline font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> SRM Verified
                </span>
              </div>
              <p className="text-xs sm:text-sm font-headline font-semibold text-secondary">
                {currentUser.email}
              </p>
              <p className="text-xs text-on-surface-variant flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-tertiary" /> {currentUser.college}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/events"
              className="bg-surface-container-high hover:bg-surface-container-highest text-primary font-headline font-bold text-xs px-5 py-3 rounded-full border border-outline-variant/40 transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Event Admin Panel</span>
            </Link>
            <Link
              href="/events"
              className="bg-primary text-on-primary font-headline font-bold text-xs px-6 py-3 rounded-full hover:bg-primary/90 transition-all shadow-md flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Explore New Events</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-outline-variant/30 scrollbar-none">
        <button
          onClick={() => setActiveTab('registered')}
          className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-headline font-bold transition-all shrink-0 ${
            activeTab === 'registered'
              ? 'bg-primary text-on-primary shadow'
              : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>My Registered Events ({registeredEvents.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-headline font-bold transition-all shrink-0 ${
            activeTab === 'saved'
              ? 'bg-secondary text-on-secondary shadow'
              : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved Events ({savedEventsList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('recommended')}
          className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-headline font-bold transition-all shrink-0 ${
            activeTab === 'recommended'
              ? 'bg-tertiary-container text-on-tertiary-container shadow'
              : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Recommended For You</span>
        </button>

        <button
          onClick={() => setActiveTab('interests')}
          className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-headline font-bold transition-all shrink-0 ${
            activeTab === 'interests'
              ? 'bg-surface text-primary border border-primary shadow'
              : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>My Club &amp; Topic Interests</span>
        </button>
      </div>

      {/* 3. Tab Content */}
      <div className="space-y-8">
        {/* Tab 1: Registered Events */}
        {activeTab === 'registered' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase">
                Confirmed Event Registrations
              </h2>
            </div>

            {registeredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {registeredEvents.map((reg) => (
                  <div
                    key={reg.id}
                    className="bg-surface-container-low border border-primary/30 rounded-[2.5rem] p-6 shadow-sm hover:shadow-md transition-all space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1 bg-tertiary-container text-tertiary text-[10px] font-headline font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1">
                          <CheckCircle2 className="w-3 h-3" /> Confirmed Student Pass
                        </span>
                        <h3 className="font-headline font-extrabold text-base sm:text-lg text-on-surface">
                          {reg.eventTitle}
                        </h3>
                      </div>
                      <span className="text-[11px] font-headline font-bold text-secondary bg-surface px-2.5 py-1 rounded-full border border-outline-variant/30 shrink-0">
                        {reg.year}
                      </span>
                    </div>

                    <div className="bg-surface p-4 rounded-2xl border border-outline-variant/20 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-on-surface-variant flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-primary" /> Date:
                        </span>
                        <span className="font-bold text-on-surface">{reg.eventDate}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-on-surface-variant flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-tertiary" /> Venue:
                        </span>
                        <span className="font-bold text-on-surface truncate max-w-[200px]">{reg.eventVenue}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-on-surface-variant">Student NetID:</span>
                        <span className="font-mono font-bold text-secondary">{reg.studentId}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[11px] text-on-surface-variant font-medium">
                        Reg ID: <strong className="font-mono">{reg.id}</strong>
                      </span>
                      <Link
                        href={`/events/${reg.eventId}`}
                        className="text-xs font-headline font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-3">
                <Calendar className="w-10 h-10 text-on-surface-variant/50 mx-auto" />
                <h3 className="font-headline font-bold text-lg text-on-surface">No registrations yet</h3>
                <p className="text-xs text-on-surface-variant">
                  Browse upcoming SRM hackathons, competitions, and workshops to claim your spot.
                </p>
                <Link
                  href="/events"
                  className="inline-block bg-primary text-on-primary font-headline font-bold text-xs px-6 py-2.5 rounded-full shadow"
                >
                  Explore Events
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Saved Events */}
        {activeTab === 'saved' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase">
              Bookmarked Events ({savedEventsList.length})
            </h2>
            {savedEventsList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {savedEventsList.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onQuickView={(ev) => setQuickViewEvent(ev)}
                    onRegister={(ev) => setRegisterEvent(ev)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-3">
                <Bookmark className="w-10 h-10 text-on-surface-variant/50 mx-auto" />
                <h3 className="font-headline font-bold text-lg text-on-surface">No saved events</h3>
                <p className="text-xs text-on-surface-variant">
                  Click the bookmark icon on any event card to save it for quick reference.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Recommended Stream */}
        {activeTab === 'recommended' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase">
              Recommended Based on Your Interests
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recommendedList.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onQuickView={(ev) => setQuickViewEvent(ev)}
                  onRegister={(ev) => setRegisterEvent(ev)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Club & Topic Interests Picker */}
        {activeTab === 'interests' && (
          <div className="bg-surface-container-low rounded-[2.5rem] p-6 sm:p-8 border border-outline-variant/30 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase">
                Customize Your Campus Stream
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Select topics and technologies you care about. We will tailor your event feed, opportunity alerts, and club recommendations.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-headline font-extrabold uppercase tracking-wider text-secondary">
                Select Your Campus Interests:
              </span>
              <div className="flex flex-wrap gap-2">
                {POPULAR_INTEREST_TAGS.map((tag) => {
                  const isSelected = selectedInterests.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      className={`text-xs font-headline font-bold px-4 py-2.5 rounded-full transition-all shadow-sm ${
                        isSelected
                          ? 'bg-primary text-on-primary scale-105 shadow'
                          : 'bg-surface hover:bg-surface-container text-on-surface border border-outline-variant/40'
                      }`}
                    >
                      {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 bg-surface rounded-2xl border border-outline-variant/30 text-xs text-on-surface-variant flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary shrink-0" />
              <span>
                Your feed currently emphasizes: <strong>{selectedInterests.join(', ')}</strong>.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <EventQuickViewModal
        event={quickViewEvent}
        isOpen={!!quickViewEvent}
        onClose={() => setQuickViewEvent(null)}
        onOpenRegister={(ev) => setRegisterEvent(ev)}
      />

      <EventRegistrationModal
        event={registerEvent}
        isOpen={!!registerEvent}
        onClose={() => setRegisterEvent(null)}
      />
    </div>
  );
}
