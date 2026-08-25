'use client';

import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Filter,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Bookmark
} from 'lucide-react';
import { SRMEvent, EventCategory } from '@/types/events';
import { useEvents } from '@/context/EventsContext';
import Link from 'next/link';

interface EventCalendarProps {
  onRegister?: (event: SRMEvent) => void;
  onQuickView?: (event: SRMEvent) => void;
}

export default function EventCalendar({ onRegister, onQuickView }: EventCalendarProps) {
  const { events, isEventSaved, toggleSaveEvent } = useEvents();

  // Current calendar view (e.g. Year: 2026, Month: 8 for August (0-indexed: 7))
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(7); // 7 = August, 8 = September
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-25');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Generate calendar days for currentMonth
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < firstDayIndex; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  // Filter events by category
  const filteredEvents = events.filter((e) => {
    if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
    return true;
  });

  // Get events on selected date
  const eventsOnSelectedDate = filteredEvents.filter((e) => e.date === selectedDate);

  // Helper to format date string YYYY-MM-DD
  const formatIsoDate = (day: number) => {
    const m = String(currentMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${currentYear}-${m}-${d}`;
  };

  return (
    <div className="bg-surface-container-low border border-outline-variant/30 rounded-[2.5rem] p-6 sm:p-8 shadow-xl space-y-6">
      {/* Calendar Header & Category Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/20">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-display text-xl shadow-md">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase leading-none">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <p className="text-xs text-on-surface-variant">
              Interactive SRM campus schedule & deadlines
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-surface border border-outline-variant/40 rounded-full px-3 py-1.5 shadow-sm">
            <Filter className="w-3.5 h-3.5 text-primary" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent text-xs font-headline font-bold text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="technical">Technical</option>
              <option value="competitions">Competitions</option>
              <option value="cultural">Cultural</option>
              <option value="sports">Sports & Gaming</option>
              <option value="workshops">Workshops</option>
              <option value="entrepreneurship">Entrepreneurship</option>
              <option value="clubs">Clubs</option>
            </select>
          </div>

          {/* Prev / Next Month Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="w-9 h-9 rounded-full bg-surface hover:bg-surface-container border border-outline-variant/40 text-on-surface flex items-center justify-center transition-colors"
              aria-label="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="w-9 h-9 rounded-full bg-surface hover:bg-surface-container border border-outline-variant/40 text-on-surface flex items-center justify-center transition-colors"
              aria-label="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Days of Week + Day Cells */}
      <div className="grid grid-cols-7 gap-2 sm:gap-3 text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div
            key={d}
            className="text-[11px] font-headline font-extrabold uppercase tracking-wider text-secondary py-1"
          >
            {d}
          </div>
        ))}

        {days.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-16 sm:h-24 rounded-2xl opacity-10 bg-surface" />;
          }

          const dateStr = formatIsoDate(day);
          const dayEvents = filteredEvents.filter((e) => e.date === dateStr);
          const isSelected = selectedDate === dateStr;
          const isToday = dateStr === '2026-08-25';

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => setSelectedDate(dateStr)}
              className={`h-16 sm:h-24 rounded-2xl p-1.5 sm:p-2.5 transition-all text-left flex flex-col justify-between border ${
                isSelected
                  ? 'bg-primary text-on-primary border-primary shadow-lg scale-105 z-10'
                  : isToday
                  ? 'bg-primary/10 border-primary/40 text-on-surface'
                  : dayEvents.length > 0
                  ? 'bg-surface border-outline-variant/40 hover:border-primary/40 text-on-surface'
                  : 'bg-surface/50 border-outline-variant/20 hover:bg-surface text-on-surface-variant'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`text-xs font-headline font-bold ${isSelected ? 'text-on-primary' : ''}`}>
                  {day}
                </span>
                {isToday && (
                  <span
                    className={`text-[9px] font-extrabold uppercase px-1 rounded ${
                      isSelected ? 'bg-on-primary text-primary' : 'bg-primary text-on-primary'
                    }`}
                  >
                    Today
                  </span>
                )}
              </div>

              {/* Event indicators */}
              <div className="w-full space-y-1 overflow-hidden">
                {dayEvents.slice(0, 2).map((ev) => (
                  <div
                    key={ev.id}
                    className={`text-[9px] font-semibold truncate rounded px-1 py-0.5 ${
                      isSelected
                        ? 'bg-on-primary/20 text-on-primary'
                        : 'bg-primary-container text-on-primary-container'
                    }`}
                  >
                    {ev.title}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div
                    className={`text-[8px] font-bold ${
                      isSelected ? 'text-on-primary' : 'text-primary'
                    }`}
                  >
                    +{dayEvents.length - 2} more
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Date Event List */}
      <div className="pt-4 border-t border-outline-variant/20 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-headline font-extrabold text-sm sm:text-base text-on-surface flex items-center gap-2">
            <span>Events on {selectedDate}</span>
            <span className="bg-primary/10 text-primary text-xs px-2.5 py-0.5 rounded-full font-bold">
              {eventsOnSelectedDate.length}
            </span>
          </h3>
        </div>

        {eventsOnSelectedDate.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eventsOnSelectedDate.map((ev) => {
              const isSaved = isEventSaved(ev.id);
              return (
                <div
                  key={ev.id}
                  className="bg-surface rounded-2xl p-4 border border-outline-variant/30 shadow-sm flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="bg-primary text-on-primary text-[10px] font-headline font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                        {ev.category}
                      </span>
                      <button
                        onClick={() => toggleSaveEvent(ev.id)}
                        className="text-on-surface-variant hover:text-secondary p-1"
                        title={isSaved ? 'Remove bookmark' : 'Bookmark'}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current text-secondary' : ''}`} />
                      </button>
                    </div>

                    <Link href={`/events/${ev.id}`}>
                      <h4 className="font-headline font-extrabold text-base text-on-surface hover:text-primary transition-colors line-clamp-1">
                        {ev.title}
                      </h4>
                    </Link>

                    <p className="text-xs text-on-surface-variant line-clamp-2">
                      {ev.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-outline-variant/10 text-xs text-on-surface-variant">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1 font-bold text-on-surface">
                        <Clock className="w-3.5 h-3.5 text-secondary" /> {ev.time}
                      </span>
                      <span className="flex items-center gap-1 truncate max-w-[180px]">
                        <MapPin className="w-3.5 h-3.5 text-tertiary shrink-0" />
                        <span className="truncate">{ev.venue}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      {onRegister && (
                        <button
                          type="button"
                          onClick={() => onRegister(ev)}
                          className="flex-1 bg-primary text-on-primary font-headline font-bold text-xs py-2 px-3 rounded-full shadow hover:bg-primary/90 transition-colors flex items-center justify-center gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Register</span>
                        </button>
                      )}
                      <Link
                        href={`/events/${ev.id}`}
                        className="bg-surface-container hover:bg-surface-container-high text-on-surface font-headline font-bold text-xs py-2 px-4 rounded-full transition-colors flex items-center justify-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-surface p-6 rounded-2xl text-center border border-outline-variant/20 text-xs text-on-surface-variant">
            No events scheduled for {selectedDate}. Click on another date with event indicators or check the upcoming event stream.
          </div>
        )}
      </div>
    </div>
  );
}
