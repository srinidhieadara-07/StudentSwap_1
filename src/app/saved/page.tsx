'use client';

import React from 'react';
import Link from 'next/link';
import { Bookmark, ArrowLeft, ArrowRight } from 'lucide-react';
import { useListings } from '@/context/ListingsContext';
import ListingCard from '@/components/ui/ListingCard';

export default function SavedListingsPage() {
  const { listings, savedListingIds } = useListings();

  const savedListings = listings.filter((l) => savedListingIds.has(l.id));

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href="/browse"
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </Link>
        <span className="text-xs font-headline font-bold text-secondary">
          {savedListings.length} Saved Item{savedListings.length === 1 ? '' : 's'}
        </span>
      </div>

      <div>
        <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-none">
          Saved Bookmarks
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Your bookmarked campus items, textbooks, and gear for quick access and meetup coordination.
        </p>
      </div>

      {savedListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-3xl p-16 text-center border border-outline-variant/30 space-y-4 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-secondary-container/40 text-secondary mx-auto flex items-center justify-center">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="font-headline font-extrabold text-2xl text-on-surface">No Saved Items Yet</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Click the bookmark icon on any campus listing while browsing to save it to your wishlist.
          </p>
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-headline font-bold text-xs shadow-md hover:bg-primary/90 transition-all"
          >
            <span>Explore Campus Listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
