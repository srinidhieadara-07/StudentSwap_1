'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Tag, MapPin, Sparkles } from 'lucide-react';
import { useListings } from '@/context/ListingsContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const { listings, categories, setFilters } = useListings();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const filtered = query.trim()
    ? listings
        .filter(
          (l) =>
            l.title.toLowerCase().includes(query.toLowerCase()) ||
            l.description.toLowerCase().includes(query.toLowerCase()) ||
            l.campus_location.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSelectListing = (id: string) => {
    onClose();
    router.push(`/listings/${id}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setFilters((prev) => ({ ...prev, search: query.trim() }));
      onClose();
      router.push('/browse');
    }
  };

  const handleCategoryClick = (catId: string) => {
    setFilters((prev) => ({ ...prev, category: catId, search: '' }));
    onClose();
    router.push('/browse');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl bg-surface rounded-3xl shadow-2xl border border-outline-variant/40 overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center px-6 py-5 border-b border-outline-variant/30">
              <Search className="w-6 h-6 text-primary shrink-0 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search textbooks, calculators, notes, campus dorm items..."
                className="w-full bg-transparent font-headline text-lg text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1 rounded-full text-on-surface-variant hover:text-on-surface mr-2"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-headline font-bold text-on-surface-variant bg-surface-container px-3 py-1.5 rounded-full hover:bg-surface-variant transition-colors"
              >
                ESC
              </button>
            </form>

            {/* Results or Quick Categories */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {query.trim() ? (
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-headline font-bold text-secondary uppercase tracking-wider">
                    <span>Matching Listings ({filtered.length})</span>
                    <button
                      onClick={handleSearchSubmit}
                      className="text-primary hover:underline flex items-center gap-1"
                    >
                      View all results <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {filtered.length > 0 ? (
                    <div className="space-y-2.5">
                      {filtered.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => handleSelectListing(item.id)}
                          className="flex items-center gap-4 p-3 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all cursor-pointer group"
                        >
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-surface-container-high shrink-0">
                            {item.images?.[0] ? (
                              <img
                                src={item.images[0].storage_path}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-primary font-bold text-xs">
                                R
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-headline font-bold text-sm text-on-surface truncate group-hover:text-primary transition-colors">
                              {item.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-on-surface-variant mt-1">
                              <span className="flex items-center gap-0.5">
                                <MapPin className="w-3 h-3 text-primary" /> {item.campus_location}
                              </span>
                              <span>•</span>
                              <span className="capitalize font-semibold text-secondary">{item.exchange_type}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-headline font-extrabold text-base text-primary">
                              {item.exchange_type === 'free' ? 'FREE' : item.exchange_type === 'trade' ? 'SWAP' : `₹${item.price}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-on-surface-variant">
                      <p className="text-sm">No items found for &quot;{query}&quot;</p>
                      <button
                        onClick={handleSearchSubmit}
                        className="mt-3 text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                      >
                        Search across all campus categories <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h5 className="text-xs font-headline font-bold text-secondary uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Popular Categories
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleCategoryClick(cat.id)}
                          className="flex items-center gap-2 bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface px-4 py-2 rounded-full font-headline font-bold text-xs transition-all shadow-sm"
                        >
                          <Tag className="w-3.5 h-3.5" />
                          <span>{cat.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-headline font-bold text-secondary uppercase tracking-wider mb-3">
                      Quick Filters
                    </h5>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <button
                        onClick={() => {
                          setFilters((prev) => ({ ...prev, exchangeType: 'free' }));
                          onClose();
                          router.push('/browse');
                        }}
                        className="p-3 bg-tertiary-fixed/30 hover:bg-tertiary-fixed/60 text-on-tertiary-fixed rounded-2xl text-xs font-headline font-bold transition-colors"
                      >
                        🎁 Free Items
                      </button>
                      <button
                        onClick={() => {
                          setFilters((prev) => ({ ...prev, exchangeType: 'trade' }));
                          onClose();
                          router.push('/browse');
                        }}
                        className="p-3 bg-secondary-fixed/40 hover:bg-secondary-fixed text-on-secondary-fixed rounded-2xl text-xs font-headline font-bold transition-colors"
                      >
                        🔄 Skill & Item Swaps
                      </button>
                      <button
                        onClick={() => {
                          setFilters((prev) => ({ ...prev, exchangeType: 'sale' }));
                          onClose();
                          router.push('/browse');
                        }}
                        className="p-3 bg-primary-fixed/40 hover:bg-primary-fixed text-on-primary-fixed-variant rounded-2xl text-xs font-headline font-bold transition-colors"
                      >
                        🏷️ Verified Student Sales
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
