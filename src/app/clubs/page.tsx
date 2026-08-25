'use client';

import React, { useState } from 'react';
import {
  Users,
  Search,
  ShieldCheck,
  Building,
  Sparkles,
  ArrowRight,
  ExternalLink,
  X,
  MapPin,
  Mail,
  Instagram,
  CheckCircle2
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { StudentClub, ClubCategory } from '@/types/events';

export default function ClubsPage() {
  const { clubs } = useEvents();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedClub, setSelectedClub] = useState<StudentClub | null>(null);

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Clubs' },
    { id: 'Technical', label: 'Technical' },
    { id: 'Coding', label: 'Coding' },
    { id: 'AI/ML', label: 'AI & ML' },
    { id: 'Cybersecurity', label: 'Cybersecurity' },
    { id: 'Robotics', label: 'Robotics' },
    { id: 'Cultural', label: 'Cultural & Drama' },
    { id: 'Literary', label: 'Literary & Debate' },
    { id: 'Photography', label: 'Photography' },
    { id: 'Entrepreneurship', label: 'E-Cell & Startups' },
  ];

  const filteredClubs = clubs.filter((club) => {
    if (activeCategory !== 'all' && club.category !== activeCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      const match =
        club.name.toLowerCase().includes(q) ||
        club.category.toLowerCase().includes(q) ||
        club.shortDescription.toLowerCase().includes(q) ||
        club.areasOfInterest.some((a) => a.toLowerCase().includes(q)) ||
        club.tags.some((t) => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/30">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-headline font-extrabold uppercase tracking-widest text-secondary mb-1">
            <Users className="w-4 h-4" />
            <span>Campus Communities Directory</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface uppercase leading-none">
            SRM Student Clubs
          </h1>
          <p className="text-sm text-on-surface-variant max-w-xl mt-2">
            Discover student-run technical societies, cultural performance troupes, coding chapters, and incubation initiatives across SRM.
          </p>
        </div>

        <div className="bg-surface-container-low px-4 py-2 rounded-2xl border border-outline-variant/30 text-xs font-headline font-semibold text-on-surface-variant">
          <span className="text-primary font-bold">{clubs.length}+</span> Registered Clubs &amp; Chapters
        </div>
      </div>

      {/* Search & Category Pills */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SRM clubs by name, category, interest..."
            className="w-full bg-surface-container-low border border-outline-variant/40 rounded-full pl-11 pr-10 py-3 text-xs sm:text-sm font-headline text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary shadow-sm"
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

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs font-headline font-bold px-4 py-2 rounded-full transition-all shrink-0 shadow-sm ${
                  isSelected
                    ? 'bg-secondary text-on-secondary scale-105 shadow'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/30'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clubs Grid */}
      {filteredClubs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <div
              key={club.id}
              className="bg-surface-container-low hover:bg-surface border border-outline-variant/30 rounded-[2.5rem] p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                {/* Header Banner & Logo */}
                <div className="relative h-28 w-full rounded-2xl overflow-hidden bg-surface-container">
                  <img src={club.bannerImage} alt={club.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-2 left-3 flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface border-2 border-surface shadow-md">
                      <img src={club.logo} alt={club.name} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="absolute top-2.5 right-2.5">
                    <span className="bg-secondary text-on-secondary text-[10px] font-headline font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
                      {club.category}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline font-extrabold text-lg text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                      {club.name}
                    </h3>
                    {club.isVerified ? (
                      <span title="Verified Campus Chapter">
                        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      </span>
                    ) : (
                      <span className="text-[10px] text-on-surface-variant/80 font-bold bg-surface px-1.5 py-0.5 rounded border border-outline-variant/30">
                        Sample
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant line-clamp-2 mt-1.5 leading-relaxed">
                    {club.shortDescription}
                  </p>
                </div>

                {/* Areas of Interest */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-headline font-bold uppercase tracking-wider text-secondary">
                    Areas of Focus
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {club.areasOfInterest.slice(0, 4).map((area) => (
                      <span
                        key={area}
                        className="bg-surface px-2.5 py-0.5 rounded-lg text-[11px] font-headline font-medium text-on-surface border border-outline-variant/30"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Upcoming Activity & Explore CTA */}
              <div className="pt-3 border-t border-outline-variant/20 space-y-3">
                <div className="bg-surface p-3 rounded-xl border border-outline-variant/20 text-xs">
                  <span className="font-bold text-secondary text-[11px] block">Next Activity:</span>
                  <p className="text-on-surface line-clamp-1 font-medium mt-0.5">
                    {club.upcomingActivity}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedClub(club)}
                  className="w-full py-2.5 rounded-full bg-surface-container hover:bg-secondary hover:text-on-secondary text-on-surface text-xs font-headline font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Explore Club Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-3">
          <Users className="w-10 h-10 text-on-surface-variant/50 mx-auto" />
          <h3 className="font-headline font-bold text-lg text-on-surface">No clubs match your filter</h3>
          <p className="text-xs text-on-surface-variant">Try selecting a different category or clearing search keywords.</p>
        </div>
      )}

      {/* Club Explorer Modal */}
      {selectedClub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-surface border border-outline-variant/40 rounded-[2.5rem] overflow-hidden shadow-2xl p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedClub(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/30 shrink-0">
                <img src={selectedClub.logo} alt={selectedClub.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="bg-secondary/10 text-secondary text-[10px] font-headline font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                  {selectedClub.category}
                </span>
                <h2 className="font-display text-2xl text-on-surface mt-1">
                  {selectedClub.name}
                </h2>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-secondary">
                About the Society
              </h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {selectedClub.fullDescription || selectedClub.shortDescription}
              </p>
            </div>

            <div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/30 space-y-2 text-xs">
              {selectedClub.meetingVenue && (
                <p className="flex items-center gap-2 text-on-surface">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span><strong>Meeting Venue:</strong> {selectedClub.meetingVenue}</span>
                </p>
              )}
              {selectedClub.leadContact && (
                <p className="flex items-center gap-2 text-on-surface">
                  <Mail className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span><strong>Contact:</strong> {selectedClub.leadContact}</span>
                </p>
              )}
              {selectedClub.memberCount && (
                <p className="flex items-center gap-2 text-on-surface">
                  <Users className="w-3.5 h-3.5 text-tertiary shrink-0" />
                  <span><strong>Community Size:</strong> {selectedClub.memberCount}+ active SRMites</span>
                </p>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedClub(null)}
                className="bg-primary text-on-primary font-headline font-bold text-xs px-6 py-2.5 rounded-full shadow"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
