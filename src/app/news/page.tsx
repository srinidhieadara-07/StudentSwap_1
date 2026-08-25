'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Calendar,
  Clock,
  User,
  ArrowRight,
  ShieldAlert,
  Search,
  Building
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { CampusUpdate, NewsCategory } from '@/types/events';

export default function NewsPage() {
  const { news } = useEvents();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    'all',
    'Achievements',
    'Technology',
    'Campus Events',
    'Innovation',
    'Clubs',
    'Workshops'
  ];

  const filteredNews = news.filter((item) => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false;
    return true;
  });

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/30">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Campus Journalism &amp; Press</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface uppercase leading-none">
            SRM Campus Updates
          </h1>
          <p className="text-sm text-on-surface-variant max-w-xl mt-2">
            Stay informed with student innovations, hackathon championship reports, technology lab milestones, and official student notices.
          </p>
        </div>

        {/* Disclaimer Tag */}
        <div className="bg-surface-container-low px-4 py-2.5 rounded-2xl border border-outline-variant/30 text-xs text-on-surface-variant max-w-xs">
          <p className="font-headline font-bold text-on-surface flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-secondary" /> Sample Information Notice
          </p>
          <p className="text-[11px] text-on-surface-variant/80 mt-0.5">
            Articles marked as &quot;Sample&quot; are for demonstration purposes.
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-headline font-bold px-4 py-2 rounded-full transition-all shrink-0 capitalize ${
                isSelected
                  ? 'bg-primary text-on-primary shadow'
                  : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/30'
              }`}
            >
              {cat === 'all' ? 'All Updates' : cat}
            </button>
          );
        })}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredNews.map((item) => (
          <article
            key={item.id}
            className="bg-surface-container-low hover:bg-surface border border-outline-variant/30 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-surface-container relative">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-primary text-on-primary text-[10px] font-headline font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {item.category}
                </span>
                {item.isSample && (
                  <span className="bg-surface/90 backdrop-blur-sm text-on-surface-variant text-[10px] font-headline font-bold px-2 py-0.5 rounded-full shadow-sm">
                    Sample
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-xs text-on-surface-variant font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> {item.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-secondary" /> {item.readTime}
                  </span>
                  <span>•</span>
                  <span className="truncate">{item.author}</span>
                </div>

                <h2 className="font-headline font-extrabold text-lg sm:text-xl text-on-surface leading-snug">
                  {item.title}
                </h2>

                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between">
                <span className="text-xs font-headline font-bold text-secondary">
                  StudentSwap SRM Press
                </span>
                <span className="text-xs font-headline font-bold text-primary flex items-center gap-1">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
