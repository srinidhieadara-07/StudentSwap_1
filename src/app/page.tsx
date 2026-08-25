'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Users,
  Briefcase,
  Sparkles,
  ArrowRight,
  Search,
  CheckCircle2,
  ShieldCheck,
  Building,
  Clock,
  MapPin,
  Flame,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Bookmark,
  PlusCircle,
  ExternalLink
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { useListings } from '@/context/ListingsContext';
import { SRMEvent, EventCategory } from '@/types/events';
import WhatsHappeningToday from '@/components/events/WhatsHappeningToday';
import RecommendedEvents from '@/components/events/RecommendedEvents';
import EventCard from '@/components/events/EventCard';
import EventRegistrationModal from '@/components/events/EventRegistrationModal';
import EventQuickViewModal from '@/components/events/EventQuickViewModal';
import ListingCard from '@/components/ui/ListingCard';

export default function HomePage() {
  const { events, clubs, opportunities, news } = useEvents();
  const { listings } = useListings();

  // Search and Category Filter for Upcoming Events section
  const [eventSearch, setEventSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Modal States
  const [quickViewEvent, setQuickViewEvent] = useState<SRMEvent | null>(null);
  const [registerEvent, setRegisterEvent] = useState<SRMEvent | null>(null);

  const eventCategories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Events' },
    { id: 'technical', label: 'Technical' },
    { id: 'competitions', label: 'Competitions' },
    { id: 'cultural', label: 'Cultural' },
    { id: 'sports', label: 'Sports' },
    { id: 'clubs', label: 'Clubs' },
    { id: 'workshops', label: 'Workshops' },
    { id: 'entrepreneurship', label: 'Entrepreneurship' },
  ];

  const filteredEvents = events.filter((event) => {
    if (activeCategory !== 'all' && event.category !== activeCategory) return false;
    if (eventSearch.trim()) {
      const q = eventSearch.toLowerCase().trim();
      const match =
        event.title.toLowerCase().includes(q) ||
        event.category.toLowerCase().includes(q) ||
        event.organizer.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q) ||
        event.tags.some((t) => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  const featuredListings = listings.slice(0, 4);

  return (
    <main className="relative z-10 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          {/* Left Column: Headline, Subtitle, Action Buttons */}
          <div className="lg:col-span-7 relative z-10 space-y-6">
            {/* Campus Verified Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full text-primary text-xs font-headline font-bold shadow-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>SRM University Official Campus Community Platform</span>
            </div>

            {/* Main Anton Display Title */}
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-primary leading-none uppercase tracking-tight">
              <span className="block">Share more.</span>
              <span className="block text-stroke opacity-80">Waste less.</span>
            </h1>

            {/* Subtitle */}
            <p className="font-body text-base sm:text-xl text-on-surface-variant max-w-xl leading-relaxed pt-1">
              Discover events, clubs, opportunities and everything happening around your student community.
            </p>

            {/* Action CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Link
                href="/browse"
                className="bg-primary text-on-primary font-headline font-extrabold text-sm sm:text-base px-8 py-4 rounded-full hover:bg-primary/90 shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
                id="hero-marketplace-btn"
              >
                <span>Browse Marketplace</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/events"
                className="bg-surface-container-high text-primary font-headline font-bold text-sm sm:text-base px-7 py-4 rounded-full hover:bg-surface-container-highest border border-outline-variant/60 hover:-translate-y-1 transition-all flex items-center gap-2 shadow-sm"
                id="hero-explore-events-btn"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Explore Events</span>
              </Link>

              <Link
                href="/clubs"
                className="bg-surface-container-high text-secondary font-headline font-bold text-sm sm:text-base px-7 py-4 rounded-full hover:bg-surface-container-highest border border-outline-variant/60 hover:-translate-y-1 transition-all flex items-center gap-2 shadow-sm"
                id="hero-find-clubs-btn"
              >
                <Users className="w-4 h-4 text-secondary" />
                <span>Find Clubs</span>
              </Link>
            </div>

            {/* Campus Highlights Stats */}
            <div className="pt-6 flex items-center gap-6 text-xs text-on-surface-variant font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span><strong>SRM Marketplace</strong> active</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
                <span><strong>50+</strong> Clubs &amp; Events</span>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Visual Showcase */}
          <div className="lg:col-span-5 relative mt-10 lg:mt-0">
            <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden border-4 border-surface shadow-2xl bg-surface-container">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&auto=format&fit=crop&q=80"
                alt="SRM University students collaborating on campus"
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-flex items-center gap-1.5 bg-primary/90 text-on-primary text-[11px] font-headline font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" /> Campus Spotlight
                </span>
                <h3 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                  Student Exchange &amp; Events
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Trade textbooks, swap electronics, join technical societies, and discover what&apos;s happening on campus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT'S HAPPENING TODAY AT SRM */}
      <WhatsHappeningToday
        onQuickView={(ev) => setQuickViewEvent(ev)}
        onRegister={(ev) => setRegisterEvent(ev)}
      />

      {/* 3. SRM CAMPUS MARKETPLACE SPOTLIGHT (BEFORE EVENTS) */}
      <section className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-6">
        <div className="bg-surface-container-low rounded-[3rem] p-8 md:p-12 border border-outline-variant/30 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1">
                <TrendingUp className="w-4 h-4" />
                <span>Circular Campus Economy</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface uppercase leading-tight">
                SRM Campus Exchange &amp; Marketplace
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Buy, sell, swap course textbooks, tech gadgets, study notes, and dorm essentials with verified SRMites.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/listings/new"
                className="bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-primary font-headline font-bold text-xs px-5 py-3 rounded-full transition-colors flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>List an Item</span>
              </Link>
              <Link
                href="/browse"
                className="bg-primary text-on-primary font-headline font-bold text-xs px-6 py-3 rounded-full hover:bg-primary/90 transition-all shadow"
              >
                <span>Browse All Items ({listings.length})</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. RECOMMENDED EVENTS (INTEREST-BASED) */}
      <RecommendedEvents
        onQuickView={(ev) => setQuickViewEvent(ev)}
        onRegister={(ev) => setRegisterEvent(ev)}
      />

      {/* 5. UPCOMING EVENTS SECTION WITH SEARCH & CATEGORY FILTERS */}
      <section className="py-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-8" id="upcoming-events">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-outline-variant/30">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Campus Event Stream</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-tight">
              Upcoming SRM Events
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mt-1">
              Hackathons, coding sprints, tech talks, cultural battles, workshops, and sports tournaments.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 bg-primary text-on-primary font-headline font-bold text-xs px-6 py-3.5 rounded-full hover:bg-primary/90 transition-all shadow-md"
            >
              <span>View All Events ({events.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Search Bar & Category Filter Pills */}
        <div className="space-y-4">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={eventSearch}
              onChange={(e) => setEventSearch(e.target.value)}
              placeholder="Search SRM events by title, organizer, topic, or venue..."
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded-full pl-11 pr-4 py-3 text-xs sm:text-sm font-headline text-on-surface focus:outline-none focus:border-primary shadow-sm"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {eventCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-xs font-headline font-bold px-4 py-2 rounded-full transition-all shrink-0 shadow-sm ${
                    isSelected
                      ? 'bg-primary text-on-primary scale-105 shadow'
                      : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/30'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Cards Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEvents.slice(0, 8).map((event) => (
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
            <Calendar className="w-10 h-10 text-on-surface-variant/50 mx-auto" />
            <h3 className="font-headline font-bold text-lg text-on-surface">No matching events found</h3>
            <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
              Try searching with different keywords or switch categories.
            </p>
            <button
              onClick={() => {
                setEventSearch('');
                setActiveCategory('all');
              }}
              className="bg-primary text-on-primary text-xs font-headline font-bold px-5 py-2.5 rounded-full shadow"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 5. STUDENT CLUBS & ORGANIZATIONS SECTION */}
      <section className="py-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-8" id="student-clubs">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant/30">
          <div>
            <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-secondary mb-1 block">
              Campus Communities
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-tight">
              Student Clubs &amp; Organizations
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mt-1">
              Join technical chapters, robotics labs, cultural troupes, photography guilds, and social teams across SRM.
            </p>
          </div>

          <Link
            href="/clubs"
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary font-headline font-bold text-xs px-6 py-3 rounded-full hover:bg-secondary/90 transition-all shadow-md self-start md:self-auto"
          >
            <span>Explore All 50+ Clubs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clubs.slice(0, 4).map((club) => (
            <div
              key={club.id}
              className="bg-surface-container-low hover:bg-surface border border-outline-variant/30 rounded-[2rem] p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-secondary/10 text-secondary text-[10px] font-headline font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    {club.category}
                  </span>
                  {club.isVerified && (
                    <span className="text-[10px] font-bold text-primary flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>

                <div className="w-12 h-12 rounded-2xl overflow-hidden bg-surface-container shadow-sm border border-outline-variant/30">
                  <img src={club.logo} alt={club.name} className="w-full h-full object-cover" />
                </div>

                <h3 className="font-headline font-extrabold text-base text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                  {club.name}
                </h3>

                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                  {club.shortDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-outline-variant/20 space-y-2">
                <p className="text-[11px] text-secondary font-headline font-semibold line-clamp-1">
                  <strong>Next Activity:</strong> {club.upcomingActivity}
                </p>

                <Link
                  href={`/clubs`}
                  className="w-full py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface hover:text-primary text-xs font-headline font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Explore Club</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SRM CAMPUS UPDATES & NEWS */}
      <section className="py-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-8" id="campus-news">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant/30">
          <div>
            <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1 block">
              University Highlights
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-tight">
              SRM Campus Updates
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mt-1">
              Achievements, technology lab milestones, student activity briefs, and festival announcements.
            </p>
          </div>

          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-primary font-headline font-bold text-xs hover:underline"
          >
            <span>Read All Updates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-low hover:bg-surface border border-outline-variant/30 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold text-on-surface-variant">
                    <span className="text-primary font-headline uppercase">{item.category}</span>
                    <span>{item.date}</span>
                  </div>

                  <h3 className="font-headline font-extrabold text-sm text-on-surface line-clamp-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/news"
                    className="text-xs font-headline font-bold text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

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
    </main>
  );
}
