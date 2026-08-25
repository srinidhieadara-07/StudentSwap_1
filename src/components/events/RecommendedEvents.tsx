'use client';

import React from 'react';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { SRMEvent } from '@/types/events';
import EventCard from './EventCard';
import { POPULAR_INTEREST_TAGS } from '@/lib/data/srm-events-data';

interface RecommendedEventsProps {
  onQuickView: (event: SRMEvent) => void;
  onRegister: (event: SRMEvent) => void;
}

export default function RecommendedEvents({ onQuickView, onRegister }: RecommendedEventsProps) {
  const { getRecommendedEvents, selectedInterests, setSelectedInterests } = useEvents();
  const recommendedEvents = getRecommendedEvents();

  const toggleInterest = (tag: string) => {
    if (selectedInterests.includes(tag)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter((t) => t !== tag));
      }
    } else {
      setSelectedInterests([...selectedInterests, tag]);
    }
  };

  return (
    <section className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-headline font-extrabold uppercase tracking-widest text-secondary mb-1">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Personalized Student Stream</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-on-surface uppercase leading-tight">
            Recommended For You
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mt-1">
            Curated based on your selected interests: {selectedInterests.join(', ')}.
          </p>
        </div>

        {/* Quick Interest Tags Selector */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-headline font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3" /> Customize Your Topics:
          </span>
          <div className="flex flex-wrap items-center gap-1.5 max-w-xl">
            {POPULAR_INTEREST_TAGS.slice(0, 8).map((tag) => {
              const isSelected = selectedInterests.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleInterest(tag)}
                  className={`text-xs font-headline font-bold px-3 py-1.5 rounded-full transition-all shrink-0 ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm scale-105'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant/30'
                  }`}
                >
                  {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendedEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onQuickView={onQuickView}
            onRegister={onRegister}
          />
        ))}
      </div>
    </section>
  );
}
