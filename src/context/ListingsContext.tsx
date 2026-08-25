'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Listing, Category, ListingStatus } from '@/types/database';
import { MOCK_LISTINGS, MOCK_CATEGORIES } from '@/lib/data/mock-data';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from './AuthContext';

interface FilterState {
  search: string;
  category: string;
  exchangeType: string;
  condition: string;
  campus: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'views';
  priceRange: [number, number];
}

interface ListingsContextType {
  listings: Listing[];
  categories: Category[];
  savedListingIds: Set<string>;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredListings: Listing[];
  getListingById: (id: string) => Listing | undefined;
  createListing: (data: Omit<Listing, 'id' | 'created_at' | 'updated_at' | 'views_count'>) => Promise<Listing>;
  updateListing: (id: string, updates: Partial<Listing>) => Promise<boolean>;
  deleteListing: (id: string) => Promise<boolean>;
  setListingStatus: (id: string, status: ListingStatus) => Promise<boolean>;
  toggleSaveListing: (listingId: string) => Promise<boolean>;
  isSaved: (listingId: string) => boolean;
}

const initialFilters: FilterState = {
  search: '',
  category: 'all',
  exchangeType: 'all',
  condition: 'all',
  campus: 'all',
  sortBy: 'newest',
  priceRange: [0, 500],
};

const ListingsContext = createContext<ListingsContextType | undefined>(undefined);

export function ListingsProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [categories] = useState<Category[]>(MOCK_CATEGORIES);
  const [savedListingIds, setSavedListingIds] = useState<Set<string>>(new Set(['listing-1']));
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const { user } = useAuth();

  // Try to load listings and saved items from Supabase if connected
  useEffect(() => {
    async function fetchListings() {
      try {
        const { data, error } = await supabase
          .from('listings')
          .select('*, owner:profiles(*), images:listing_images(*), category:categories(*)')
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          setListings(data as Listing[]);
        }
      } catch {
        // Use initial mock listings
      }
    }

    async function fetchSaved() {
      if (!user) return;
      try {
        const { data, error } = await supabase
          .from('saved_listings')
          .select('listing_id')
          .eq('user_id', user.id);

        if (!error && data) {
          setSavedListingIds(new Set(data.map((item: any) => item.listing_id)));
        }
      } catch {
        // keep local state
      }
    }

    fetchListings();
    fetchSaved();

    // Supabase Realtime channel for listings
    const channel = supabase
      .channel('public:listings')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'listings' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newListing = payload.new as Listing;
            setListings((prev) => [newListing, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            const updated = payload.new as Listing;
            setListings((prev) =>
              prev.map((item) => (item.id === updated.id ? { ...item, ...updated } : item))
            );
          } else if (payload.eventType === 'DELETE') {
            const old = payload.old as { id: string };
            setListings((prev) => prev.filter((item) => item.id !== old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const getListingById = (id: string) => {
    return listings.find((l) => l.id === id);
  };

  const createListing = async (
    data: Omit<Listing, 'id' | 'created_at' | 'updated_at' | 'views_count'>
  ): Promise<Listing> => {
    const newId = `listing-${Date.now()}`;
    const newListing: Listing = {
      ...data,
      id: newId,
      views_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      owner: user || undefined,
    };

    setListings((prev) => [newListing, ...prev]);

    // Background sync to Supabase if connected
    try {
      await supabase.from('listings').insert({
        id: newId,
        owner_id: data.owner_id,
        title: data.title,
        description: data.description,
        category_id: data.category_id,
        condition: data.condition,
        exchange_type: data.exchange_type,
        price: data.price,
        currency: data.currency,
        campus_location: data.campus_location,
        status: data.status || 'active',
      });
    } catch {
      // Optimistic state maintained
    }

    return newListing;
  };

  const updateListing = async (id: string, updates: Partial<Listing>): Promise<boolean> => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item
      )
    );

    try {
      await supabase.from('listings').update(updates).eq('id', id);
    } catch {
      // optimistic update maintained
    }

    return true;
  };

  const deleteListing = async (id: string): Promise<boolean> => {
    setListings((prev) => prev.filter((item) => item.id !== id));
    try {
      await supabase.from('listings').delete().eq('id', id);
    } catch {
      // optimistic update maintained
    }
    return true;
  };

  const setListingStatus = async (id: string, status: ListingStatus): Promise<boolean> => {
    return updateListing(id, { status });
  };

  const toggleSaveListing = async (listingId: string): Promise<boolean> => {
    const nextSaved = new Set(savedListingIds);
    let isNowSaved = false;

    if (nextSaved.has(listingId)) {
      nextSaved.delete(listingId);
      isNowSaved = false;
    } else {
      nextSaved.add(listingId);
      isNowSaved = true;
    }

    setSavedListingIds(nextSaved);

    if (user) {
      try {
        if (isNowSaved) {
          await supabase.from('saved_listings').insert({ user_id: user.id, listing_id: listingId });
        } else {
          await supabase
            .from('saved_listings')
            .delete()
            .eq('user_id', user.id)
            .eq('listing_id', listingId);
        }
      } catch {
        // optimistic state maintained
      }
    }

    return isNowSaved;
  };

  const isSaved = (listingId: string) => {
    return savedListingIds.has(listingId);
  };

  // Compute filtered listings
  const filteredListings = listings.filter((listing) => {
    // Only show active listings in main browse
    if (listing.status !== 'active') return false;

    // Search query filter (title, description, location)
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      const matchTitle = listing.title.toLowerCase().includes(q);
      const matchDesc = listing.description.toLowerCase().includes(q);
      const matchLoc = listing.campus_location.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchLoc) return false;
    }

    // Category filter
    if (filters.category !== 'all' && listing.category_id !== filters.category) {
      return false;
    }

    // Exchange Type filter (sale, trade, free, service)
    if (filters.exchangeType !== 'all' && listing.exchange_type !== filters.exchangeType) {
      return false;
    }

    // Condition filter
    if (filters.condition !== 'all' && listing.condition !== filters.condition) {
      return false;
    }

    // Campus location filter
    if (filters.campus !== 'all') {
      if (!listing.campus_location.toLowerCase().includes(filters.campus.toLowerCase())) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'newest') {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    if (filters.sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (filters.sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (filters.sortBy === 'views') {
      return b.views_count - a.views_count;
    }
    return 0;
  });

  return (
    <ListingsContext.Provider
      value={{
        listings,
        categories,
        savedListingIds,
        filters,
        setFilters,
        resetFilters,
        filteredListings,
        getListingById,
        createListing,
        updateListing,
        deleteListing,
        setListingStatus,
        toggleSaveListing,
        isSaved,
      }}
    >
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings() {
  const context = useContext(ListingsContext);
  if (!context) {
    throw new Error('useListings must be used within a ListingsProvider');
  }
  return context;
}
