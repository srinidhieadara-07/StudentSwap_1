'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  X,
  RotateCcw,
  Tag,
  MapPin,
  Sparkles,
  DollarSign,
  Repeat,
  Gift,
  PlusCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useListings } from '@/context/ListingsContext';
import ListingCard from '@/components/ui/ListingCard';

function BrowseContent() {
  const searchParams = useSearchParams();
  const { listings, filteredListings, categories, filters, setFilters, resetFilters } = useListings();
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Sync category param from URL if present
  useEffect(() => {
    const catParam = searchParams.get('category');
    const typeParam = searchParams.get('type');
    if (catParam) {
      setFilters((prev) => ({ ...prev, category: catParam }));
    }
    if (typeParam) {
      setFilters((prev) => ({ ...prev, exchangeType: typeParam }));
    }
  }, [searchParams, setFilters]);

  const exchangeTypes = [
    { id: 'all', label: 'All Listings', icon: Sparkles },
    { id: 'sale', label: 'For Sale', icon: DollarSign },
    { id: 'trade', label: 'Trade / Swap', icon: Repeat },
    { id: 'free', label: 'Free Finds', icon: Gift },
    { id: 'service', label: 'Skills & Services', icon: Tag },
  ];

  const conditions = [
    { id: 'all', label: 'All Conditions' },
    { id: 'new', label: 'Brand New' },
    { id: 'like_new', label: 'Like New' },
    { id: 'good', label: 'Good' },
    { id: 'fair', label: 'Fair' },
  ];

  const campuses = [
    { id: 'all', label: 'All Campus Spots' },
    { id: 'library', label: 'Libraries (Main, Green, Moffitt)' },
    { id: 'union', label: 'Student Union / Quad' },
    { id: 'hall', label: 'Residence Halls & Dorms' },
    { id: 'engineering', label: 'Engineering / Science Buildings' },
  ];

  const activeFiltersCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.exchangeType !== 'all' ? 1 : 0) +
    (filters.condition !== 'all' ? 1 : 0) +
    (filters.campus !== 'all' ? 1 : 0) +
    (filters.search.trim() ? 1 : 0);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/30">
        <div>
          <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1 block">
            Campus Marketplace
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface uppercase leading-none">
            Browse All Items
          </h1>
          <p className="text-sm text-on-surface-variant mt-2 max-w-lg">
            Find textbooks, student notes, electronics, dorm essentials, and skill swaps listed across campus.
          </p>
        </div>

        <Link
          href="/listings/new"
          className="inline-flex items-center gap-2 bg-primary-container text-on-primary-container font-headline font-bold text-sm px-6 py-3 rounded-full hover:bg-primary hover:text-on-primary transition-all shadow-md self-start md:self-auto shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Item</span>
        </Link>
      </div>

      {/* Search Bar & Quick Exchange Type Pills */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              placeholder="Search by keywords, course code, author, campus meetup location..."
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded-full pl-12 pr-10 py-3.5 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary shadow-sm"
            />
            {filters.search && (
              <button
                onClick={() => setFilters((prev) => ({ ...prev, search: '' }))}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))
              }
              className="bg-surface-container-low border border-outline-variant/40 text-on-surface rounded-full px-5 py-3.5 text-xs font-headline font-bold focus:outline-none focus:border-primary shadow-sm cursor-pointer"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="price-asc">Sort: Price (Low to High)</option>
              <option value="price-desc">Sort: Price (High to Low)</option>
              <option value="views">Sort: Most Popular</option>
            </select>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsFilterDrawerOpen(!isFilterDrawerOpen)}
              className={`md:hidden flex items-center gap-1.5 px-5 py-3.5 rounded-full text-xs font-headline font-bold border transition-colors ${
                activeFiltersCount > 0
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-low text-on-surface border-outline-variant/40'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>Filters ({activeFiltersCount})</span>
            </button>
          </div>
        </div>

        {/* Exchange Type Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {exchangeTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = filters.exchangeType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => setFilters((prev) => ({ ...prev, exchangeType: type.id }))}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-headline font-bold transition-all shrink-0 shadow-sm ${
                  isSelected
                    ? 'bg-primary text-on-primary scale-105 shadow'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{type.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Browse Layout: Sidebar Filters + Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside
          className={`md:col-span-3 space-y-6 bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30 ${
            isFilterDrawerOpen ? 'block' : 'hidden md:block'
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
            <h3 className="font-headline font-extrabold text-base text-on-surface flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" />
              <span>Filters</span>
            </h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          {/* Categories Filter */}
          <div>
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary mb-3">
              Categories
            </label>
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              <button
                onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-headline font-semibold transition-colors flex items-center justify-between ${
                  filters.category === 'all'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <span>All Categories</span>
                <span>{listings.length}</span>
              </button>
              {categories.map((cat) => {
                const count = listings.filter((l) => l.category_id === cat.id).length;
                const isSelected = filters.category === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setFilters((prev) => ({ ...prev, category: cat.id }))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-headline font-semibold transition-colors flex items-center justify-between ${
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className="truncate pr-2">{cat.name}</span>
                    <span className="text-[11px] opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Item Condition */}
          <div>
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary mb-3">
              Condition
            </label>
            <div className="space-y-1.5">
              {conditions.map((cond) => {
                const isSelected = filters.condition === cond.id;
                return (
                  <button
                    key={cond.id}
                    onClick={() => setFilters((prev) => ({ ...prev, condition: cond.id }))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-headline font-semibold transition-colors ${
                      isSelected
                        ? 'bg-secondary text-on-secondary'
                        : 'text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {cond.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Campus Location */}
          <div>
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary mb-3">
              Campus Meetup Spot
            </label>
            <div className="space-y-1.5">
              {campuses.map((camp) => {
                const isSelected = filters.campus === camp.id;
                return (
                  <button
                    key={camp.id}
                    onClick={() => setFilters((prev) => ({ ...prev, campus: camp.id }))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-headline font-semibold transition-colors truncate ${
                      isSelected
                        ? 'bg-tertiary-container text-on-tertiary-container'
                        : 'text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {camp.label}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Listings Grid Content */}
        <main className="md:col-span-9 space-y-6">
          {/* Active Filter Chips */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pb-2">
              <span className="text-xs font-bold text-on-surface-variant mr-1">Active filters:</span>
              {filters.search && (
                <span className="inline-flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-on-surface border border-outline-variant/40">
                  Search: &quot;{filters.search}&quot;
                  <button onClick={() => setFilters((prev) => ({ ...prev, search: '' }))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.category !== 'all' && (
                <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/20">
                  Category: {categories.find((c) => c.id === filters.category)?.name}
                  <button onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.exchangeType !== 'all' && (
                <span className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">
                  Type: {filters.exchangeType}
                  <button onClick={() => setFilters((prev) => ({ ...prev, exchangeType: 'all' }))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.condition !== 'all' && (
                <span className="inline-flex items-center gap-1.5 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold">
                  Condition: {filters.condition}
                  <button onClick={() => setFilters((prev) => ({ ...prev, condition: 'all' }))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-primary hover:underline ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Listings Count Header */}
          <div className="flex items-center justify-between text-xs font-headline font-bold text-on-surface-variant">
            <span>Showing {filteredListings.length} campus listings</span>
          </div>

          {/* Grid */}
          {filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary-container/40 text-primary mx-auto flex items-center justify-center">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="font-headline font-extrabold text-2xl text-on-surface">No Listings Found</h3>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                No items match your active filters. Try clearing your search keywords or switching category filters.
              </p>
              <div className="pt-2 flex justify-center gap-4">
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-full bg-surface text-primary font-headline font-bold text-xs shadow-sm hover:shadow hover:bg-primary hover:text-on-primary transition-all border border-outline-variant/40"
                >
                  Reset All Filters
                </button>
                <Link
                  href="/listings/new"
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-headline font-bold text-xs shadow-md hover:bg-primary/90 transition-all"
                >
                  Post First Item in Category
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="max-w-container-max mx-auto p-12 text-center text-sm font-headline">Loading marketplace...</div>}>
      <BrowseContent />
    </Suspense>
  );
}
