'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  CreditCard,
  Bookmark,
  Share2,
  Flag,
  ShieldCheck,
  MapPin,
  Clock,
  Eye,
  Gift,
  Repeat,
  IndianRupee,
  Sparkles,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useListings } from '@/context/ListingsContext';
import { useChat } from '@/context/ChatContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import ReportModal from '@/components/ui/ReportModal';
import ListingCard from '@/components/ui/ListingCard';
import SafetyGuidanceBanner from '@/components/ui/SafetyGuidanceBanner';

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getListingById, listings, isSaved, toggleSaveListing } = useListings();
  const { startConversationWithSeller } = useChat();
  const { user } = useAuth();
  const { success, info, error } = useToast();

  const listingId = params.id as string;
  const listing = getListingById(listingId);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isStartingChat, setIsStartingChat] = useState(false);

  if (!listing) {
    return (
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20 text-center space-y-4">
        <h2 className="font-display text-4xl text-primary">Listing Not Found</h2>
        <p className="text-sm text-on-surface-variant max-w-md mx-auto">
          This campus listing may have been exchanged, sold, or removed by its owner.
        </p>
        <Link
          href="/browse"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-headline font-bold text-xs shadow-md"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </Link>
      </div>
    );
  }

  const saved = isSaved(listing.id);
  const isOwner = user?.id === listing.owner_id;
  const images =
    listing.images && listing.images.length > 0
      ? listing.images.map((img) => img.storage_path)
      : ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80'];

  const relatedListings = listings
    .filter((l) => l.category_id === listing.category_id && l.id !== listing.id)
    .slice(0, 3);

  const handleStartChat = async () => {
    if (isOwner) {
      info('Your listing', 'You cannot message yourself on your own listing.');
      return;
    }
    setIsStartingChat(true);
    try {
      const convId = await startConversationWithSeller(listing);
      success('Chat Started', `Connected with ${listing.owner?.full_name || 'Seller'}.`);
      router.push(`/inbox?id=${convId}`);
    } catch {
      error('Failed to open chat', 'Please try again.');
    } finally {
      setIsStartingChat(false);
    }
  };

  const handleBuyNow = () => {
    if (isOwner) {
      info('Your listing', 'You cannot purchase your own item.');
      return;
    }
    router.push(`/checkout/${listing.id}`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: listing.title,
          text: `Check out "${listing.title}" on Studentswap!`,
          url: window.location.href,
        });
      } catch {
        // Ignored
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      success('Link Copied', 'Listing URL copied to clipboard.');
    }
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-12">
      {/* Back Button & Breadcrumbs */}
      <div className="flex items-center justify-between text-xs font-headline font-bold text-on-surface-variant">
        <Link href="/browse" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Marketplace
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors"
            aria-label="Share listing"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsReportOpen(true)}
            className="p-2 rounded-full bg-surface-container hover:bg-error-container hover:text-error transition-colors"
            aria-label="Report listing"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Listing Layout: Image Gallery + Detail Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Multi-Image Carousel / Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Photo */}
          <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-surface-container-high border border-outline-variant/40 shadow-xl group">
            <img
              src={images[activeImageIndex]}
              alt={`${listing.title} - Photo ${activeImageIndex + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/80 hover:bg-surface text-on-surface flex items-center justify-center backdrop-blur-md shadow-md transition-all"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/80 hover:bg-surface text-on-surface flex items-center justify-center backdrop-blur-md shadow-md transition-all"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Exchange Badge */}
            <div className="absolute top-4 left-4">
              {listing.exchange_type === 'free' ? (
                <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3.5 py-1.5 rounded-full font-headline font-extrabold text-xs shadow-md flex items-center gap-1">
                  <Gift className="w-4 h-4" /> 100% FREE
                </span>
              ) : listing.exchange_type === 'trade' ? (
                <span className="bg-secondary-container text-on-secondary-container px-3.5 py-1.5 rounded-full font-headline font-extrabold text-xs shadow-md flex items-center gap-1">
                  <Repeat className="w-4 h-4" /> ITEM / SKILL SWAP
                </span>
              ) : listing.exchange_type === 'service' ? (
                <span className="bg-surface-container-highest text-primary px-3.5 py-1.5 rounded-full font-headline font-extrabold text-xs shadow-md flex items-center gap-1 border border-primary/20">
                  <Sparkles className="w-4 h-4" /> SKILL SHARE
                </span>
              ) : (
                <span className="bg-primary text-on-primary px-3.5 py-1.5 rounded-full font-headline font-extrabold text-xs shadow-md flex items-center gap-1">
                  <IndianRupee className="w-4 h-4" /> FOR SALE
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-primary scale-105 shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Listing Details & Actions */}
        <div className="lg:col-span-5 space-y-6">
          {/* Header & Price */}
          <div className="space-y-3 pb-6 border-b border-outline-variant/30">
            <div className="flex items-center gap-2">
              <span className="text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                {listing.category?.name || 'Campus Item'}
              </span>
              <span>•</span>
              <span className="text-xs font-headline font-bold uppercase text-on-surface-variant bg-surface-container-high px-2.5 py-0.5 rounded-full">
                Condition: {listing.condition.replace('_', ' ')}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl text-on-surface leading-tight">
              {listing.title}
            </h1>

            <div className="flex items-baseline gap-3 pt-2">
              {listing.exchange_type === 'free' ? (
                <span className="font-display text-4xl text-tertiary">FREE GIFT</span>
              ) : listing.exchange_type === 'trade' || listing.exchange_type === 'service' ? (
                <span className="font-display text-4xl text-secondary">OPEN TO TRADE</span>
              ) : (
                <span className="font-display text-5xl text-primary">₹{listing.price}</span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            {listing.exchange_type === 'sale' && listing.price > 0 && !isOwner && (
              <button
                onClick={handleBuyNow}
                className="w-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-base py-4 rounded-full shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                id="buy-now-btn"
              >
                <CreditCard className="w-5 h-5" />
                <span>Buy with Campus Checkout (${listing.price})</span>
              </button>
            )}

            {!isOwner && (
              <button
                onClick={handleStartChat}
                disabled={isStartingChat}
                className={`w-full font-headline font-extrabold text-base py-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 ${
                  listing.exchange_type === 'sale' && listing.price > 0
                    ? 'bg-surface-container-high text-primary hover:bg-surface-container-highest border border-outline-variant/40'
                    : 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary'
                }`}
                id="request-item-btn"
              >
                <MessageSquare className="w-5 h-5" />
                <span>
                  {isStartingChat
                    ? 'Connecting...'
                    : listing.exchange_type === 'free'
                    ? 'Request Free Item'
                    : listing.exchange_type === 'trade'
                    ? 'Propose a Trade'
                    : 'Chat with Student Seller'}
                </span>
              </button>
            )}

            {isOwner && (
              <Link
                href={`/my-listings`}
                className="w-full bg-surface-container-high text-primary font-headline font-bold text-sm py-4 rounded-full border border-outline-variant/40 flex items-center justify-center gap-2 hover:bg-surface-container-highest"
              >
                <span>Manage Your Listing</span>
              </Link>
            )}

            <button
              onClick={async () => {
                const nowSaved = await toggleSaveListing(listing.id);
                if (nowSaved) success('Saved', `"${listing.title}" added to bookmarks.`);
                else info('Removed', `"${listing.title}" removed from bookmarks.`);
              }}
              className="w-full py-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-headline font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-outline-variant/30"
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-primary text-primary' : ''}`} />
              <span>{saved ? 'Saved in Your Bookmarks' : 'Bookmark for Later'}</span>
            </button>
          </div>

          {/* Seller Verified Profile Card */}
          <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/30 space-y-4">
            <h4 className="text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Listed by Verified Student
            </h4>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center font-display text-xl text-primary shrink-0 overflow-hidden shadow-sm">
                {listing.owner?.avatar_url ? (
                  <img
                    src={listing.owner.avatar_url}
                    alt={listing.owner.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  listing.owner?.full_name?.slice(0, 1) || 'S'
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h5 className="font-headline font-extrabold text-base text-on-surface truncate">
                    {listing.owner?.full_name || 'Verified Student'}
                  </h5>
                  <span title="Verified Campus Student">
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant font-medium truncate">
                  {listing.owner?.college || 'University Member'}
                </p>
                {listing.owner?.course && (
                  <p className="text-[11px] text-secondary font-semibold mt-0.5 truncate">
                    {listing.owner.course}
                  </p>
                )}
              </div>
            </div>

            {listing.owner?.bio && (
              <p className="text-xs text-on-surface-variant leading-relaxed pt-1">
                &ldquo;{listing.owner.bio}&rdquo;
              </p>
            )}

            <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between text-xs text-on-surface-variant font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" /> Fast Responder (~15m)
              </span>
              <Link
                href={`/profile/${listing.owner_id}`}
                className="text-primary font-bold hover:underline"
              >
                View Profile & Listings →
              </Link>
            </div>
          </div>

          {/* Description & Meetup Spot */}
          <div className="space-y-4 pt-2">
            <div>
              <h4 className="text-xs font-headline font-bold uppercase tracking-wider text-secondary mb-2">
                Item Description
              </h4>
              <p className="text-sm text-on-surface leading-relaxed whitespace-pre-line font-body">
                {listing.description}
              </p>
            </div>

            <div className="p-4 bg-surface-container rounded-2xl flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <div>
                <span className="text-xs font-headline font-bold text-on-surface block">
                  Campus Pickup Location
                </span>
                <span className="text-xs text-on-surface-variant">
                  {listing.campus_location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Guidance Banner */}
      <SafetyGuidanceBanner />

      {/* Related Campus Items */}
      {relatedListings.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-3xl text-on-surface uppercase leading-none">
              More in {listing.category?.name || 'Category'}
            </h3>
            <Link
              href={`/browse?category=${listing.category_id}`}
              className="text-xs font-headline font-bold text-primary hover:underline"
            >
              See all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedListings.map((rel) => (
              <ListingCard key={rel.id} listing={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="listing"
        targetId={listing.id}
        targetTitle={listing.title}
      />
    </div>
  );
}
