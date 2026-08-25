'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  Search,
  Filter,
  Grid,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building,
  RotateCcw,
  X
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { SRMEvent, EventCategory } from '@/types/events';
import EventCard from '@/components/events/EventCard';
import EventRegistrationModal from '@/components/events/EventRegistrationModal';
import EventQuickViewModal from '@/components/events/EventQuickViewModal';

function EventsContent() {
  const searchParams = useSearchParams();
  const { events } = useEvents();

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeType, setActiveType] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');

  const [quickViewEvent, setQuickViewEvent] = useState<SRMEvent | null>(null);
  const [registerEvent, setRegisterEvent] = useState<SRMEvent | null>(null);

  // Sync category or filter from URL query
  useEffect(() => {
    const cat = searchParams.get('category');
    const filter = searchParams.get('filter');
    if (cat) setActiveCategory(cat);
    if (filter === 'today') {
      setActiveCategory('all');
    }
  }, [searchParams]);

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Categories' },
    { id: 'technical', label: 'Technical' },
    { id: 'competitions', label: 'Competitions' },
    { id: 'cultural', label: 'Cultural' },
    { id: 'sports', label: 'Sports & Gaming' },
    { id: 'clubs', label: 'Club Recruitment' },
    { id: 'workshops', label: 'Workshops' },
    { id: 'entrepreneurship', label: 'Entrepreneurship' },
  ];

  const types = [
    { id: 'all', label: 'All Formats' },
    { id: 'hackathon', label: 'Hackathons' },
    { id: 'ai_prompt', label: 'AI & Prompt Battles' },
    { id: 'cybersecurity', label: 'Cybersecurity / CTF' },
    { id: 'coding', label: 'Coding Sprints' },
    { id: 'music', label: 'Music & Bands' },
    { id: 'dance', label: 'Dance' },
    { id: 'gaming', label: 'Esports' },
    { id: 'quiz', label: 'Quizzes' },
    { id: 'photography_design', label: 'Design & Photos' },
  ];

  const filteredEvents = events.filter((ev) => {
    if (activeCategory !== 'all' && ev.category !== activeCategory) return false;
    if (activeType !== 'all' && ev.type !== activeType) return false;
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      const match =
        ev.title.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.tags.some((t) => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setActiveType('all');
  };

  const hasActiveFilters = activeCategory !== 'all' || activeType !== 'all' || search.trim() !== '';

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/30">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1">
            <CalendarIcon className="w-4 h-4" />
            <span>Campus Event Directory</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface uppercase leading-none">
            SRM Student Events
          </h1>
          <p className="text-sm text-on-surface-variant max-w-xl mt-2">
            Explore technical hackathons, cultural festivals, sports cups, workshops, and student club activities across all SRM campuses.
          </p>
        </div>

        <div className="bg-surface-container-low px-4 py-2 rounded-2xl border border-outline-variant/30 text-xs font-headline font-semibold text-on-surface-variant self-start md:self-auto">
          <span className="text-primary font-bold">{events.length}</span> Active Events &amp; Contests
        </div>
      </div>

      {/* Grid Directory View */}
      <div className="space-y-6">
          {/* Search Bar & Category Filter Pills */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search SRM events by name, organizer, topics (#AI, #Cybersecurity)..."
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-full pl-11 pr-10 py-3.5 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary shadow-sm"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Event Type Specific Filter */}
              <div className="flex items-center gap-2">
                <select
                  value={activeType}
                  onChange={(e) => setActiveType(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/40 text-on-surface rounded-full px-4 py-3.5 text-xs font-headline font-bold focus:outline-none focus:border-primary shadow-sm cursor-pointer"
                >
                  {types.map((t) => (
                    <option key={t.id} value={t.id}>
                      Format: {t.label}
                    </option>
                  ))}
                </select>

                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="px-4 py-3.5 rounded-full bg-surface-container text-xs font-headline font-bold text-primary hover:underline flex items-center gap-1 shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat.id;
                const count =
                  cat.id === 'all'
                    ? events.length
                    : events.filter((e) => e.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-headline font-bold transition-all shrink-0 shadow-sm ${
                      isSelected
                        ? 'bg-primary text-on-primary scale-105 shadow'
                        : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/30'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? 'bg-on-primary/20 text-on-primary'
                          : 'bg-surface text-on-surface-variant'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Events Count Info */}
          <div className="flex items-center justify-between text-xs font-headline font-bold text-on-surface-variant">
            <span>Showing {filteredEvents.length} SRM student events</span>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onQuickView={(ev) => setQuickViewEvent(ev)}
                  onRegister={(ev) => setRegisterEvent(ev)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-4">
              <CalendarIcon className="w-12 h-12 text-on-surface-variant/40 mx-auto" />
              <h3 className="font-headline font-extrabold text-xl text-on-surface">No Events Found</h3>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                No SRM events match your selected filters. Try broadening your keywords or clearing category filters.
              </p>
              <button
                onClick={resetFilters}
                className="bg-primary text-on-primary text-xs font-headline font-bold px-6 py-3 rounded-full shadow hover:bg-primary/90 transition-all"
              >
                Reset All Filters
              </button>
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

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="max-w-container-max mx-auto p-12 text-center text-sm font-headline">Loading events directory...</div>}>
      <EventsContent />
    </Suspense>
  );
}
