'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, Save, ArrowLeft, User, Building2, MapPin, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import CollegeSearchSelect from '@/components/ui/CollegeSearchSelect';

export default function SettingsPage() {
  const { user, isVerified, updateProfile } = useAuth();
  const { success, error } = useToast();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [college, setCollege] = useState(user?.college || '');
  const [course, setCourse] = useState(user?.course || '');
  const [gradYear, setGradYear] = useState<number | string>(user?.graduation_year || 2026);
  const [campusLocation, setCampusLocation] = useState(user?.campus_location || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || '');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.full_name);
      setCollege(user.college);
      setCourse(user.course || '');
      setGradYear(user.graduation_year || 2026);
      setCampusLocation(user.campus_location || '');
      setBio(user.bio || '');
      setAvatarUrl(user.avatar_url || '');
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await updateProfile({
        full_name: fullName,
        college,
        course: course || null,
        graduation_year: Number(gradYear) || null,
        campus_location: campusLocation || null,
        bio: bio || null,
        avatar_url: avatarUrl || null,
      });

      if (res.success) {
        success('Profile Saved', 'Your student profile information has been updated.');
      } else {
        error('Save Failed', res.error || 'Unable to update profile.');
      }
    } catch {
      error('Error', 'An unexpected error occurred.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <Link
          href={`/profile/${user?.id || 'me'}`}
          className="inline-flex items-center gap-1.5 text-xs font-headline font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Profile
        </Link>
        <div className="flex items-center gap-1.5 text-xs font-headline font-bold text-primary">
          <ShieldCheck className="w-4 h-4" />
          <span>{isVerified ? 'Verified Student Account' : 'Pending Verification'}</span>
        </div>
      </div>

      <div>
        <h1 className="font-display text-4xl sm:text-5xl text-primary uppercase leading-none">
          Profile Settings
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Update your student public profile, college details, course, and campus pickup preferences.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-low p-6 sm:p-10 rounded-[2.5rem] border border-outline-variant/30 space-y-6 shadow-sm"
      >
        {/* Avatar Section */}
        <div className="flex items-center gap-5 pb-6 border-b border-outline-variant/20">
          <div className="w-20 h-20 rounded-2xl bg-primary-fixed flex items-center justify-center font-display text-2xl text-primary shrink-0 overflow-hidden shadow-sm">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              fullName.slice(0, 1) || 'S'
            )}
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Profile Photo URL
            </label>
            <input
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Full Name & Verified Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Verified College Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                disabled
                value={user?.email || 'student@college.edu.in'}
                className="w-full bg-surface/50 border border-outline-variant/30 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface-variant cursor-not-allowed opacity-80"
              />
            </div>
          </div>
        </div>

        {/* Searchable College / University */}
        <div className="space-y-1.5">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            College / University
          </label>
          <CollegeSearchSelect
            value={college}
            onChange={(selected) => setCollege(selected)}
            placeholder="Search or enter your college..."
          />
        </div>

        {/* Course & Graduation Year */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-8 space-y-1.5">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Major / Course
            </label>
            <input
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="e.g. Computer Science, Mechanical Engineering, Commerce"
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="sm:col-span-4 space-y-1.5">
            <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
              Class Of
            </label>
            <input
              type="number"
              value={gradYear}
              onChange={(e) => setGradYear(e.target.value)}
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Pickup Location */}
        <div className="space-y-1.5">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Default Campus Pickup Location
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={campusLocation}
              onChange={(e) => setCampusLocation(e.target.value)}
              placeholder="e.g. Central Library Entrance, North Canteen, Student Activity Center"
              className="w-full bg-surface border border-outline-variant/40 rounded-2xl pl-11 pr-4 py-3 text-sm font-headline text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <p className="text-[11px] text-on-surface-variant/80 pl-1">
            This pickup location will be pre-filled when creating new item listings.
          </p>
        </div>

        {/* Bio */}
        <div className="space-y-1.5">
          <label className="block text-xs font-headline font-bold uppercase tracking-wider text-secondary">
            Short Student Bio
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Introduce yourself to fellow students across campus..."
            className="w-full bg-surface border border-outline-variant/40 rounded-2xl p-4 text-sm font-headline text-on-surface focus:outline-none focus:border-primary leading-relaxed"
          />
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-outline-variant/30 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="px-8 py-3.5 rounded-full bg-primary hover:bg-primary/90 text-on-primary font-headline font-extrabold text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
