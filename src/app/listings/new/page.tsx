'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, PlusCircle, Sparkles, ShieldCheck, AlertCircle, Info } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useListings } from '@/context/ListingsContext';
import { useToast } from '@/context/ToastContext';
import ImageUploader from '@/components/ui/ImageUploader';
import { ListingSchema } from '@/lib/validation';
import { ListingCondition, ExchangeType } from '@/types/database';

export default function NewListingPage() {
  const router = useRouter();
  const { user, isVerified } = useAuth();
  const { categories, createListing } = useListings();
  const { success, error } = useToast();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'textbooks');
  const [condition, setCondition] = useState<ListingCondition>('like_new');
  const [exchangeType, setExchangeType] = useState<ExchangeType>('sale');
  const [price, setPrice] = useState<number>(20);
  const [campusLocation, setCampusLocation] = useState(user?.campus_location || 'Main Campus Library');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
  ]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleExchangeTypeChange = (type: ExchangeType) => {
    setExchangeType(type);
    if (type === 'free' || type === 'trade' || type === 'service') {
      setPrice(0);
    } else if (price === 0) {
      setPrice(15);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!user) {
      error('Authentication Required', 'Please sign in with your college email to post listings.');
      router.push('/auth/login');
      return;
    }

    const payload = {
      title,
      description,
      category_id: categoryId,
      condition,
      exchange_type: exchangeType,
      price: exchangeType === 'free' || exchangeType === 'trade' ? 0 : Number(price),
      campus_location: campusLocation,
      images,
    };

    const validation = ListingSchema.safeParse(payload);
    if (!validation.success) {
      const errMap: Record<string, string> = {};
      validation.error.errors.forEach((err) => {
        const field = err.path[0]?.toString() || 'general';
        errMap[field] = err.message;
      });
      setErrors(errMap);
      error('Validation Error', 'Please check the highlighted fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const newListing = await createListing({
        owner_id: user.id,
        title,
        description,
        category_id: categoryId,
        condition,
        exchange_type: exchangeType,
        price: exchangeType === 'free' || exchangeType === 'trade' ? 0 : Number(price),
        currency: 'INR',
        campus_location: campusLocation,
        status: 'active',
        images: images.map((path, idx) => ({
          id: `img-${Date.now()}-${idx}`,
          listing_id: '',
          storage_path: path,
          display_order: idx,
          created_at: new Date().toISOString(),
        })),
      });

      success('Listing Published! 🎉', `"${title}" is now active for campus discovery.`);
      router.push(`/listings/${newListing.id}`);
    } catch {
      error('Submission Failed', 'An error occurred while publishing your item.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Breadcrumb Header */}
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link href="/browse" className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </Link>
        <span className="text-xs font-headline font-bold uppercase tracking-wider text-primary">
          Verified Student Marketplace
        </span>
      </div>

      <div>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Post an Item to Studentswap
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          List textbooks, electronics, study notes, event tickets, or offer peer skill tutoring across campus.
        </p>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-8 bg-surface-container-low p-6 sm:p-10 rounded-[2.5rem] border border-outline-variant/30 shadow-sm">
        {/* Photos Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="font-headline font-extrabold text-base text-on-surface">
              Item Photos <span className="text-primary">*</span>
            </label>
            <span className="text-xs text-on-surface-variant">Add up to 6 high-res photos</span>
          </div>
          <ImageUploader images={images} onChange={setImages} maxImages={6} />
          {errors.images && <p className="text-xs font-semibold text-error">{errors.images}</p>}
        </div>

        {/* Title & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-8 space-y-2">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Listing Title <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Stewart Calculus 9th Edition or TI-84 Calculator"
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
            />
            {errors.title && <p className="text-xs font-semibold text-error">{errors.title}</p>}
          </div>

          <div className="sm:col-span-4 space-y-2">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Category <span className="text-primary">*</span>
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
        <div className="space-y-3">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Exchange Type <span className="text-primary">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'sale', label: '💵 For Sale', desc: 'Set a cash/card price' },
              { id: 'trade', label: '🔄 Item Swap', desc: 'Trade for gear/books' },
              { id: 'free', label: '🎁 Free Gift', desc: 'Zero cost giveaway' },
              { id: 'service', label: '🤝 Skill Share', desc: 'Tutoring or service' },
            ].map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => handleExchangeTypeChange(t.id as ExchangeType)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  exchangeType === t.id
                    ? 'bg-primary text-on-primary border-primary shadow-md'
                    : 'bg-surface border-outline-variant/30 text-on-surface hover:bg-surface-container'
                }`}
              >
                <div className="font-headline font-bold text-sm">{t.label}</div>
                <div className="text-[11px] opacity-80 mt-1">{t.desc}</div>
              </button>
            ))}
          </div>

          {/* Conditional Price Input */}
          {exchangeType === 'sale' && (
            <div className="pt-2 max-w-xs space-y-1.5">
              <label className="block text-xs font-headline font-bold uppercase tracking-wider text-on-surface">
                Price (INR ₹) <span className="text-primary">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-display text-xl">₹</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-10 pr-4 py-3 text-lg font-headline font-bold text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              {errors.price && <p className="text-xs font-semibold text-error">{errors.price}</p>}
            </div>
          )}
        </div>

        {/* Condition Selection */}
        <div className="space-y-3">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Condition <span className="text-primary">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {[
              { id: 'new', label: 'Brand New' },
              { id: 'like_new', label: 'Like New' },
              { id: 'good', label: 'Good' },
              { id: 'fair', label: 'Fair' },
              { id: 'not_applicable', label: 'N/A (Skill/Notes)' },
            ].map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => setCondition(c.id as ListingCondition)}
                className={`py-3 px-3 rounded-2xl border text-center text-xs font-headline font-bold transition-all ${
                  condition === c.id
                    ? 'bg-secondary text-on-secondary border-secondary shadow-sm'
                    : 'bg-surface border-outline-variant/30 text-on-surface hover:bg-surface-container'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Campus Pickup Location */}
        <div className="space-y-2">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Campus Meetup Location <span className="text-primary">*</span>
          </label>
          <input
            type="text"
            value={campusLocation}
            onChange={(e) => setCampusLocation(e.target.value)}
            placeholder="e.g. Main Library Entrance, Student Union Coffee Shop, North Quad"
            className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3.5 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
          />
          {errors.campus_location && <p className="text-xs font-semibold text-error">{errors.campus_location}</p>}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Detailed Description <span className="text-primary">*</span>
          </label>
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the item condition, edition, course relevance, reason for sharing, and preferred meetup hours..."
            className="w-full bg-surface border border-outline-variant/40 rounded-2xl p-4 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary leading-relaxed"
          />
          {errors.description && <p className="text-xs font-semibold text-error">{errors.description}</p>}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-on-surface-variant">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span>Visible to all verified students across the campus network.</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              href="/browse"
              className="w-1/2 sm:w-auto text-center px-6 py-3.5 rounded-full text-xs font-headline font-bold text-on-surface-variant hover:bg-surface-variant transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-1/2 sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-xl transition-all disabled:opacity-50 hover:-translate-y-0.5"
              id="submit-new-listing-btn"
            >
              {isSubmitting ? 'Publishing...' : 'Publish Listing'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
