'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  GraduationCap,
  Calendar,
  Star,
  Layers,
  ArrowLeft,
  Settings,
  Mail,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useListings } from '@/context/ListingsContext';
import { MOCK_PROFILES } from '@/lib/data/mock-data';
import ListingCard from '@/components/ui/ListingCard';

export default function UserProfilePage() {
  const params = useParams();
  const { user: currentUser } = useAuth();
  const { listings } = useListings();

  const profileId = params.id as string;
  const isMe = currentUser?.id === profileId;

  const profile = isMe
    ? currentUser
    : MOCK_PROFILES[profileId] || {
        id: profileId,
        email: 'student@college.edu',
        full_name: 'Verified Student',
        avatar_url: null,
        college: 'Campus University',
        course: 'General Studies',
        graduation_year: 2026,
        campus_location: 'Main Campus Quad',
        bio: 'Student trader on Studentswap.',
        is_verified: true,
        is_banned: false,
        rating: 5.0,
        review_count: 5,
        created_at: '2025-09-01T00:00:00Z',
        updated_at: '2026-08-25T00:00:00Z',
      };

  const userListings = listings.filter(
    (l) => l.owner_id === profileId || (isMe && (l.owner_id === currentUser?.id || l.owner_id === 'user-1'))
  );

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-10">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href="/browse"
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </Link>
        {isMe && (
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-primary hover:underline"
          >
            <Settings className="w-3.5 h-3.5" /> Edit Profile & Settings
          </Link>
        )}
      </div>

      {/* Profile Header Hero Card */}
      <div className="bg-surface-container-low p-8 sm:p-12 rounded-[3rem] border border-outline-variant/30 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
          <div className="w-24 h-24 sm:w-28 sm:w-28 rounded-3xl bg-primary-fixed flex items-center justify-center font-display text-4xl text-primary shrink-0 overflow-hidden shadow-md border-2 border-surface">
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt={profile.full_name} className="w-full h-full object-cover" />
            ) : (
              profile.full_name.slice(0, 1)
            )}
          </div>

          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-3xl sm:text-4xl text-on-surface leading-tight truncate">
                {profile.full_name}
              </h1>
              {profile.is_verified && (
                <span className="inline-flex items-center gap-1 text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full shadow-sm">
                  <ShieldCheck className="w-4 h-4" /> Verified Student
                </span>
              )}
            </div>

            <p className="text-sm font-headline font-semibold text-secondary flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>{profile.college}</span>
              {profile.course && <span>• {profile.course}</span>}
              {profile.graduation_year && <span>• Class of &apos;{profile.graduation_year.toString().slice(-2)}</span>}
            </p>

            {profile.bio && (
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl leading-relaxed pt-1">
                {profile.bio}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-on-surface-variant font-medium">
              {profile.campus_location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> {profile.campus_location}
                </span>
              )}
              <span className="flex items-center gap-1 text-tertiary font-bold">
                <Star className="w-3.5 h-3.5 fill-current" /> {profile.rating.toFixed(2)} ({profile.review_count} reviews)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* User's Listings Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl text-on-surface uppercase leading-none">
            Active Listings ({userListings.length})
          </h2>
        </div>

        {userListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {userListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-low rounded-3xl p-12 text-center border border-outline-variant/30 space-y-2">
            <Layers className="w-8 h-8 mx-auto text-outline-variant" />
            <h4 className="font-headline font-bold text-base text-on-surface">No Active Listings</h4>
            <p className="text-xs text-on-surface-variant">This student does not currently have any active items.</p>
          </div>
        )}
      </div>
    </div>
  );
}
