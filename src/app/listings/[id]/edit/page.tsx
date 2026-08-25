'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Trash2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useListings } from '@/context/ListingsContext';
import { useToast } from '@/context/ToastContext';
import ImageUploader from '@/components/ui/ImageUploader';
import { ListingCondition, ExchangeType, ListingStatus } from '@/types/database';

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { getListingById, updateListing, deleteListing, categories } = useListings();
  const { success, error, info } = useToast();

  const listingId = params.id as string;
  const listing = getListingById(listingId);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [condition, setCondition] = useState<ListingCondition>('good');
  const [exchangeType, setExchangeType] = useState<ExchangeType>('sale');
  const [price, setPrice] = useState<number>(0);
  const [campusLocation, setCampusLocation] = useState('');
  const [status, setStatus] = useState<ListingStatus>('active');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (listing) {
      setTitle(listing.title);
      setDescription(listing.description);
      setCategoryId(listing.category_id);
      setCondition(listing.condition);
      setExchangeType(listing.exchange_type);
      setPrice(listing.price);
      setCampusLocation(listing.campus_location);
      setStatus(listing.status);
      setImages(listing.images?.map((img) => img.storage_path) || []);
    }
  }, [listing]);

  if (!listing) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-display text-3xl text-primary">Listing Not Found</h2>
        <Link href="/my-listings" className="text-xs font-bold text-primary hover:underline">
          Return to My Listings
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateListing(listing.id, {
        title,
        description,
        category_id: categoryId,
        condition,
        exchange_type: exchangeType,
        price: exchangeType === 'free' || exchangeType === 'trade' ? 0 : Number(price),
        campus_location: campusLocation,
        status,
        images: images.map((path, idx) => ({
          id: `img-${Date.now()}-${idx}`,
          listing_id: listing.id,
          storage_path: path,
          display_order: idx,
          created_at: new Date().toISOString(),
        })),
      });

      success('Listing Updated', `"${title}" has been updated.`);
      router.push(`/listings/${listing.id}`);
    } catch {
      error('Failed to update', 'An error occurred while saving.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      await deleteListing(listing.id);
      info('Listing Deleted', 'Item removed from marketplace.');
      router.push('/my-listings');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href={`/listings/${listing.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Cancel Editing
        </Link>
        <button
          onClick={handleDelete}
          className="text-xs font-headline font-bold text-error hover:bg-error-container/30 px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Delete Listing
        </button>
      </div>

      <div>
        <h1 className="font-display text-4xl text-primary uppercase leading-none">Edit Campus Listing</h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Update item details, photos, or change status to reserved/exchanged.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-surface-container-low p-6 sm:p-10 rounded-[2.5rem] border border-outline-variant/30 shadow-sm">
        {/* Status selector */}
        <div className="space-y-2">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Listing Status
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'active', label: '🟢 Active & Available' },
              { id: 'reserved', label: '🟡 Reserved / Hold' },
              { id: 'exchanged', label: '🟣 Exchanged / Sold' },
              { id: 'archived', label: '⚪ Archived' },
            ].map((st) => (
              <button
                type="button"
                key={st.id}
                onClick={() => setStatus(st.id as ListingStatus)}
                className={`py-3 px-3 rounded-2xl border text-center text-xs font-headline font-bold transition-all ${
                  status === st.id
                    ? 'bg-primary text-on-primary border-primary shadow-sm'
                    : 'bg-surface border-outline-variant/30 text-on-surface hover:bg-surface-container'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Photos */}
        <div className="space-y-3">
          <label className="font-headline font-extrabold text-base text-on-surface">Photos</label>
          <ImageUploader images={images} onChange={setImages} maxImages={6} />
        </div>

        {/* Title & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-8 space-y-2">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="sm:col-span-4 space-y-2">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Exchange Type & Price */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-6 space-y-2">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Exchange Type
            </label>
            <select
              value={exchangeType}
              onChange={(e) => setExchangeType(e.target.value as ExchangeType)}
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="sale">For Sale</option>
              <option value="trade">Item Swap / Trade</option>
              <option value="free">Free Gift</option>
              <option value="service">Skill Share / Service</option>
            </select>
          </div>

          {exchangeType === 'sale' && (
            <div className="sm:col-span-6 space-y-2">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
                Price ($)
              </label>
              <input
                type="number"
                min="1"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          )}
        </div>

        {/* Location & Description */}
        <div className="space-y-2">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Campus Meetup Location
          </label>
          <input
            type="text"
            value={campusLocation}
            onChange={(e) => setCampusLocation(e.target.value)}
            className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Description
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-surface border border-outline-variant/40 rounded-2xl p-4 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        {/* Save CTA */}
        <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3.5 rounded-full bg-primary text-on-primary font-headline font-bold text-sm shadow-md hover:bg-primary/90 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSubmitting ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
