'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PlusCircle, Edit3, Trash2, CheckCircle2, Eye, ShieldCheck, Tag } from 'lucide-react';
import { useListings } from '@/context/ListingsContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { ListingStatus } from '@/types/database';

export default function MyListingsPage() {
  const { listings, setListingStatus, deleteListing } = useListings();
  const { user } = useAuth();
  const { success, info } = useToast();
  const [activeTab, setActiveTab] = useState<ListingStatus | 'all'>('all');

  // In demo mode or connected mode, filter by user id or show user's mock listings
  const myListings = listings.filter((l) => l.owner_id === user?.id || l.owner_id === 'user-1');

  const filtered = activeTab === 'all' ? myListings : myListings.filter((l) => l.status === activeTab);

  const handleStatusChange = async (id: string, newStatus: ListingStatus) => {
    await setListingStatus(id, newStatus);
    success('Status Updated', `Listing marked as ${newStatus}.`);
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      await deleteListing(id);
      info('Deleted', 'Listing has been removed.');
    }
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-outline-variant/30">
        <div>
          <span className="text-xs font-headline font-extrabold uppercase tracking-widest text-primary mb-1 block">
            Seller & Trader Dashboard
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-none">
            My Campus Listings
          </h1>
          <p className="text-sm text-on-surface-variant mt-2">
            Manage your active items, mark items as exchanged, or update prices and descriptions.
          </p>
        </div>

        <Link
          href="/listings/new"
          className="inline-flex items-center gap-2 bg-primary-container text-on-primary-container font-headline font-bold text-sm px-6 py-3.5 rounded-full hover:bg-primary hover:text-on-primary transition-all shadow-md self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Item</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { id: 'all', label: `All (${myListings.length})` },
          { id: 'active', label: `🟢 Active (${myListings.filter((l) => l.status === 'active').length})` },
          { id: 'reserved', label: `🟡 Reserved (${myListings.filter((l) => l.status === 'reserved').length})` },
          { id: 'exchanged', label: `🟣 Exchanged (${myListings.filter((l) => l.status === 'exchanged').length})` },
          { id: 'archived', label: `⚪ Archived (${myListings.filter((l) => l.status === 'archived').length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-2.5 rounded-full text-xs font-headline font-bold transition-all shrink-0 ${
              activeTab === tab.id
                ? 'bg-primary text-on-primary shadow'
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Listings Table / Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((item) => {
            const img = item.images?.[0]?.storage_path || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800';
            return (
              <div
                key={item.id}
                className="bg-surface-container-low p-5 sm:p-6 rounded-3xl border border-outline-variant/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm hover:shadow transition-shadow"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-surface-container-high shrink-0">
                    <img src={img} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-headline font-bold uppercase tracking-wider bg-surface px-2.5 py-0.5 rounded-full text-secondary">
                        {item.category_id}
                      </span>
                      <span className="text-[10px] font-headline font-semibold text-on-surface-variant">
                        • {item.exchange_type.toUpperCase()}
                      </span>
                    </div>
                    <Link href={`/listings/${item.id}`} className="font-headline font-extrabold text-base text-on-surface hover:text-primary transition-colors block truncate max-w-md">
                      {item.title}
                    </Link>
                    <p className="text-xs text-on-surface-variant flex items-center gap-3">
                      <span className="font-bold text-primary">
                        {item.exchange_type === 'free' ? 'FREE' : item.exchange_type === 'trade' ? 'SWAP' : `₹${item.price}`}
                      </span>
                      <span>•</span>
                      <span>{item.campus_location}</span>
                    </p>
                  </div>
                </div>

                {/* Status & Action Controls */}
                <div className="flex flex-wrap items-center gap-2.5 self-end md:self-auto shrink-0">
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value as ListingStatus)}
                    className="bg-surface border border-outline-variant/40 rounded-full px-4 py-2 text-xs font-headline font-bold text-on-surface focus:outline-none focus:border-primary cursor-pointer shadow-sm"
                  >
                    <option value="active">Active</option>
                    <option value="reserved">Reserved</option>
                    <option value="exchanged">Exchanged / Sold</option>
                    <option value="archived">Archived</option>
                  </select>

                  <Link
                    href={`/listings/${item.id}/edit`}
                    className="p-2.5 rounded-full bg-surface hover:bg-surface-variant text-on-surface transition-colors shadow-sm"
                    title="Edit listing"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="p-2.5 rounded-full bg-surface hover:bg-error-container hover:text-error text-on-surface transition-colors shadow-sm"
                    title="Delete listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary-container/40 text-primary mx-auto flex items-center justify-center">
            <Tag className="w-8 h-8" />
          </div>
          <h3 className="font-headline font-extrabold text-2xl text-on-surface">No Listings Found in Tab</h3>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto">
            You don&apos;t have any items under the current status filter.
          </p>
          <Link
            href="/listings/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-headline font-bold text-xs shadow-md"
          >
            <PlusCircle className="w-4 h-4" /> Create Your First Listing
          </Link>
        </div>
      )}
    </div>
  );
}
