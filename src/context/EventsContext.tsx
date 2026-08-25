'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SRMEvent,
  StudentClub,
  CampusOpportunity,
  CampusUpdate,
  EventRegistration,
  EventCategory
} from '@/types/events';
import {
  SRM_EVENTS,
  SRM_CLUBS,
  SRM_OPPORTUNITIES,
  SRM_CAMPUS_UPDATES,
  TODAY_STR
} from '@/lib/data/srm-events-data';

interface EventsContextType {
  events: SRMEvent[];
  clubs: StudentClub[];
  opportunities: CampusOpportunity[];
  news: CampusUpdate[];
  todayEvents: SRMEvent[];
  savedEventIds: Set<string>;
  registeredEvents: EventRegistration[];
  recentlyViewedEventIds: string[];
  selectedInterests: string[];
  toggleSaveEvent: (eventId: string) => void;
  isEventSaved: (eventId: string) => boolean;
  isEventRegistered: (eventId: string) => boolean;
  registerForEvent: (params: {
    eventId: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    department?: string;
    year?: string;
  }) => Promise<{ success: boolean; message: string }>;
  setSelectedInterests: (interests: string[]) => void;
  addRecentlyViewed: (eventId: string) => void;
  getEventById: (id: string) => SRMEvent | undefined;
  getRecommendedEvents: () => SRMEvent[];
  // Admin Methods
  addEvent: (event: SRMEvent) => void;
  updateEvent: (id: string, updates: Partial<SRMEvent>) => void;
  deleteEvent: (id: string) => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<SRMEvent[]>(SRM_EVENTS);
  const [clubs] = useState<StudentClub[]>(SRM_CLUBS);
  const [opportunities] = useState<CampusOpportunity[]>(SRM_OPPORTUNITIES);
  const [news] = useState<CampusUpdate[]>(SRM_CAMPUS_UPDATES);

  const [savedEventIds, setSavedEventIds] = useState<Set<string>>(new Set(['srm-hackathon-2026']));
  const [registeredEvents, setRegisteredEvents] = useState<EventRegistration[]>([
    {
      id: 'reg-sample-1',
      eventId: 'srm-ai-prompt-battle-2026',
      studentId: 'RA2311003010123',
      studentName: 'Arjun Mehta',
      studentEmail: 'arjun.m@srmist.edu.in',
      department: 'Computer Science & Engineering',
      year: '3rd Year',
      registeredAt: '2026-08-24T18:00:00Z',
      eventTitle: 'SRM GenAI Prompt Battle & LLM Hack Challenge',
      eventDate: '2026-08-25',
      eventVenue: 'SRM Tech Park, 6th Floor Computing Lab'
    }
  ]);
  const [recentlyViewedEventIds, setRecentlyViewedEventIds] = useState<string[]>([
    'srm-ai-prompt-battle-2026',
    'srm-hackathon-2026',
    'srm-cyberkavach-ctf'
  ]);
  const [selectedInterests, setSelectedInterestsState] = useState<string[]>([
    'AI',
    'Coding',
    'Cybersecurity',
    'Hackathon'
  ]);

  // Load persisted user preferences from localStorage on mount
  useEffect(() => {
    try {
      const savedIds = localStorage.getItem('srm_saved_event_ids');
      if (savedIds) {
        setSavedEventIds(new Set(JSON.parse(savedIds)));
      }
      const regList = localStorage.getItem('srm_registered_events');
      if (regList) {
        setRegisteredEvents(JSON.parse(regList));
      }
      const interests = localStorage.getItem('srm_selected_interests');
      if (interests) {
        setSelectedInterestsState(JSON.parse(interests));
      }
      const customEvents = localStorage.getItem('srm_custom_events');
      if (customEvents) {
        setEvents(JSON.parse(customEvents));
      }
    } catch {
      // Offline fallback
    }
  }, []);

  // Sync saved event IDs
  const toggleSaveEvent = (eventId: string) => {
    setSavedEventIds((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
      } else {
        next.add(eventId);
      }
      try {
        localStorage.setItem('srm_saved_event_ids', JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const isEventSaved = (eventId: string) => savedEventIds.has(eventId);

  const isEventRegistered = (eventId: string) =>
    registeredEvents.some((r) => r.eventId === eventId);

  const registerForEvent = async (params: {
    eventId: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    department?: string;
    year?: string;
  }): Promise<{ success: boolean; message: string }> => {
    const event = events.find((e) => e.id === params.eventId);
    if (!event) return { success: false, message: 'Event not found.' };

    if (isEventRegistered(params.eventId)) {
      return { success: false, message: 'You have already registered for this event.' };
    }

    const newReg: EventRegistration = {
      id: `reg-${Date.now()}`,
      eventId: event.id,
      studentId: params.studentId || 'SRMIST-STUDENT',
      studentName: params.studentName,
      studentEmail: params.studentEmail,
      department: params.department || 'B.Tech Engineering',
      year: params.year || '3rd Year',
      registeredAt: new Date().toISOString(),
      eventTitle: event.title,
      eventDate: event.date,
      eventVenue: event.venue
    };

    const updated = [newReg, ...registeredEvents];
    setRegisteredEvents(updated);
    try {
      localStorage.setItem('srm_registered_events', JSON.stringify(updated));
    } catch {}

    // Update event registration counter
    setEvents((prev) =>
      prev.map((e) =>
        e.id === params.eventId
          ? { ...e, registeredCount: (e.registeredCount || 0) + 1 }
          : e
      )
    );

    return {
      success: true,
      message: `Registration confirmed for ${event.title}! A confirmation pass has been added to your dashboard.`
    };
  };

  const setSelectedInterests = (interests: string[]) => {
    setSelectedInterestsState(interests);
    try {
      localStorage.setItem('srm_selected_interests', JSON.stringify(interests));
    } catch {}
  };

  const addRecentlyViewed = (eventId: string) => {
    setRecentlyViewedEventIds((prev) => {
      const filtered = prev.filter((id) => id !== eventId);
      return [eventId, ...filtered].slice(0, 8);
    });
  };

  const getEventById = (id: string) => events.find((e) => e.id === id);

  // Recommendations based on tags or category
  const getRecommendedEvents = () => {
    if (selectedInterests.length === 0) return events.slice(0, 4);

    const scored = events.map((event) => {
      let score = 0;
      event.tags.forEach((tag) => {
        if (selectedInterests.some((interest) => interest.toLowerCase() === tag.toLowerCase())) {
          score += 2;
        }
      });
      if (selectedInterests.some((i) => event.category.toLowerCase().includes(i.toLowerCase()))) {
        score += 1;
      }
      return { event, score };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .map((s) => s.event)
      .slice(0, 4);
  };

  // Today's events
  const todayEvents = events.filter((e) => e.date === TODAY_STR || e.status === 'happening_today');

  // Admin Methods
  const addEvent = (newEvent: SRMEvent) => {
    const updated = [newEvent, ...events];
    setEvents(updated);
    try {
      localStorage.setItem('srm_custom_events', JSON.stringify(updated));
    } catch {}
  };

  const updateEvent = (id: string, updates: Partial<SRMEvent>) => {
    const updated = events.map((e) => (e.id === id ? { ...e, ...updates } : e));
    setEvents(updated);
    try {
      localStorage.setItem('srm_custom_events', JSON.stringify(updated));
    } catch {}
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    try {
      localStorage.setItem('srm_custom_events', JSON.stringify(updated));
    } catch {}
  };

  return (
    <EventsContext.Provider
      value={{
        events,
        clubs,
        opportunities,
        news,
        todayEvents,
        savedEventIds,
        registeredEvents,
        recentlyViewedEventIds,
        selectedInterests,
        toggleSaveEvent,
        isEventSaved,
        isEventRegistered,
        registerForEvent,
        setSelectedInterests,
        addRecentlyViewed,
        getEventById,
        getRecommendedEvents,
        addEvent,
        updateEvent,
        deleteEvent
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
}
