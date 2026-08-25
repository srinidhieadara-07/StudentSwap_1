'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, MapPin, ShieldCheck, Repeat, Gift, IndianRupee, Sparkles } from 'lucide-react';
import { Listing } from '@/types/database';
import { useListings } from '@/context/ListingsContext';
import { useToast } from '@/context/ToastContext';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const { isSaved, toggleSaveListing } = useListings();
  const { success, info } = useToast();
  const saved = isSaved(listing.id);

  const handleBookmarkClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nowSaved = await toggleSaveListing(listing.id);
    if (nowSaved) {
      success('Saved to bookmarks', `"${listing.title}" added to your saved items.`);
    } else {
      info('Removed bookmark', `"${listing.title}" removed from your saved items.`);
    }
  };

  const getExchangeBadge = () => {
    switch (listing.exchange_type) {
      case 'free':
        return (
          <div className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-headline font-extrabold text-xs shadow-sm flex items-center gap-1">
            <Gift className="w-3.5 h-3.5" /> FREE
          </div>
        );
      case 'trade':
        return (
          <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-headline font-extrabold text-xs shadow-sm flex items-center gap-1">
            <Repeat className="w-3.5 h-3.5" /> SWAP / TRADE
          </div>
        );
      case 'service':
        return (
          <div className="bg-surface-container-highest text-primary px-3 py-1 rounded-full font-headline font-extrabold text-xs shadow-sm flex items-center gap-1 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" /> SKILL SHARE
          </div>
        );
      default:
        return (
          <div className="bg-primary text-on-primary px-3 py-1 rounded-full font-headline font-extrabold text-xs shadow-sm flex items-center gap-1">
            <IndianRupee className="w-3.5 h-3.5" /> FOR SALE
          </div>
        );
    }
  };

  const imageSrc =
    listing.images?.[0]?.storage_path ||
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80';

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', damping: 18, stiffness: 300 }}
      className="group relative bg-surface rounded-3xl p-4 shadow-sm hover:shadow-xl border border-outline-variant/40 flex flex-col transition-shadow duration-300"
    >
      <Link href={`/listings/${listing.id}`} className="block flex-1 flex flex-col">
        {/* Photo Container */}
        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-surface-container-high mb-4">
          <img
            src={imageSrc}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Type Badge */}
          <div className="absolute top-3 left-3 z-10">{getExchangeBadge()}</div>

          {/* Save Bookmark Button */}
          <button
            onClick={handleBookmarkClick}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
              saved
                ? 'bg-primary text-on-primary scale-105'
                : 'bg-surface/90 text-on-surface hover:bg-surface hover:text-primary backdrop-blur-md'
            }`}
            aria-label={saved ? 'Remove bookmark' : 'Save listing'}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>

          {/* Condition Tag */}
          <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md text-on-surface text-[10px] font-headline font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm border border-outline-variant/30">
            {listing.condition.replace('_', ' ')}
          </div>
        </div>

        {/* Card Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h3 className="font-headline font-extrabold text-base text-on-surface leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                {listing.title}
              </h3>
              <div className="text-right shrink-0">
                {listing.exchange_type === 'free' ? (
                  <span className="font-display text-xl text-tertiary">FREE</span>
                ) : listing.exchange_type === 'trade' || listing.exchange_type === 'service' ? (
                  <span className="font-display text-xl text-secondary">SWAP</span>
                ) : (
                  <span className="font-display text-2xl text-primary">₹{listing.price}</span>
                )}
              </div>
            </div>

            <p className="text-xs text-on-surface-variant line-clamp-2 mb-3 leading-relaxed">
              {listing.description}
            </p>
          </div>

          {/* Footer Meta: Seller & Campus Location */}
          <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between text-xs text-on-surface-variant">
            <div className="flex items-center gap-1.5 truncate max-w-[55%]">
              <div className="w-5 h-5 rounded-full bg-primary-fixed flex items-center justify-center text-[10px] font-bold text-primary shrink-0 overflow-hidden">
                {listing.owner?.avatar_url ? (
                  <img src={listing.owner.avatar_url} alt={listing.owner.full_name} className="w-full h-full object-cover" />
                ) : (
                  listing.owner?.full_name?.slice(0, 1) || 'S'
                )}
              </div>
              <span className="font-headline font-semibold text-on-surface truncate">
                {listing.owner?.full_name?.split(' ')[0] || 'Student'}
              </span>
              <span title="Verified Campus Student">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
              </span>
            </div>

            <div className="flex items-center gap-1 text-[11px] text-on-surface-variant font-medium shrink-0">
              <MapPin className="w-3 h-3 text-secondary" />
              <span className="truncate max-w-[110px]">{listing.campus_location}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
