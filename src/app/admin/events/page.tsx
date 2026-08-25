'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Settings,
  Plus,
  Edit2,
  Trash2,
  ShieldCheck,
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  X,
  Sparkles,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import { useEvents } from '@/context/EventsContext';
import { useToast } from '@/context/ToastContext';
import { SRMEvent, EventCategory, EventType, EventStatus } from '@/types/events';

export default function AdminEventsPage() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const { success, error: toastError } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EventCategory>('technical');
  const [type, setType] = useState<EventType>('hackathon');
  const [date, setDate] = useState('2026-09-01');
  const [time, setTime] = useState('10:00 AM - 04:00 PM');
  const [venue, setVenue] = useState('SRM Tech Park 6th Floor');
  const [campus, setCampus] = useState('SRM IST Kattankulathur (Main Campus)');
  const [organizer, setOrganizer] = useState('SRM Technical Society');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000&auto=format&fit=crop&q=80');
  const [registrationLink, setRegistrationLink] = useState('https://events.srmist.edu.in/register');
  const [status, setStatus] = useState<EventStatus>('open');
  const [eligibility, setEligibility] = useState('All SRM Students');
  const [tagsStr, setTagsStr] = useState('Coding, Tech, SRM');
  const [isVerified, setIsVerified] = useState(true);

  const openAddModal = () => {
    setEditingEventId(null);
    setTitle('');
    setDescription('');
    setDate('2026-09-01');
    setTime('10:00 AM - 04:00 PM');
    setVenue('SRM Tech Park 6th Floor');
    setOrganizer('SRM Technical Society');
    setStatus('open');
    setIsModalOpen(true);
  };

  const openEditModal = (ev: SRMEvent) => {
    setEditingEventId(ev.id);
    setTitle(ev.title);
    setCategory(ev.category);
    setType(ev.type);
    setDate(ev.date);
    setTime(ev.time);
    setVenue(ev.venue);
    setCampus(ev.campus);
    setOrganizer(ev.organizer);
    setDescription(ev.description);
    setImage(ev.image);
    setRegistrationLink(ev.registrationLink || '');
    setStatus(ev.status);
    setEligibility(ev.eligibility);
    setTagsStr(ev.tags.join(', '));
    setIsVerified(ev.isVerified);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toastError('Missing Fields', 'Please enter a title and description.');
      return;
    }

    const tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (editingEventId) {
      updateEvent(editingEventId, {
        title,
        category,
        type,
        date,
        time,
        venue,
        campus,
        organizer,
        description,
        image,
        registrationLink,
        status,
        eligibility,
        tags,
        isVerified,
      });
      success('Event Updated!', `Successfully updated ${title}`);
    } else {
      const newEvent: SRMEvent = {
        id: `srm-event-${Date.now()}`,
        title,
        category,
        type,
        date,
        time,
        venue,
        campus,
        organizer,
        description,
        image,
        registrationLink,
        status,
        eligibility,
        tags,
        isVerified,
        registeredCount: 0,
        maxCapacity: 200,
      };
      addEvent(newEvent);
      success('Event Created!', `Successfully published ${title}`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, eventTitle: string) => {
    if (confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
      deleteEvent(id);
      success('Event Deleted', `Removed ${eventTitle}`);
    }
  };

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-outline-variant/30">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 text-xs font-headline font-bold text-on-surface-variant hover:text-primary mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase leading-none">
            SRM Event Admin Console
          </h1>
          <p className="text-sm text-on-surface-variant max-w-xl mt-1">
            Manage university student events, update registration links, set live statuses, and add new hackathons or competitions.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="bg-primary text-on-primary font-headline font-bold text-xs px-6 py-3.5 rounded-full shadow hover:bg-primary/90 transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Event</span>
        </button>
      </div>

      {/* Events Table / List */}
      <div className="bg-surface-container-low rounded-[2.5rem] p-6 border border-outline-variant/30 shadow-md space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
          <h2 className="font-headline font-extrabold text-lg text-on-surface">
            Managed Campus Events ({events.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-outline-variant/20 font-headline uppercase text-on-surface-variant tracking-wider">
                <th className="py-3 px-3">Event Title</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Date / Venue</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Verified</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {events.map((ev) => (
                <tr key={ev.id} className="hover:bg-surface transition-colors">
                  <td className="py-4 px-3">
                    <p className="font-bold text-on-surface font-headline text-sm line-clamp-1">
                      {ev.title}
                    </p>
                    <p className="text-[11px] text-secondary font-medium">{ev.organizer}</p>
                  </td>
                  <td className="py-4 px-3">
                    <span className="bg-primary/10 text-primary font-headline font-bold px-2.5 py-1 rounded-full uppercase text-[10px]">
                      {ev.category}
                    </span>
                  </td>
                  <td className="py-4 px-3 space-y-0.5">
                    <p className="font-semibold text-on-surface">{ev.date}</p>
                    <p className="text-on-surface-variant line-clamp-1">{ev.venue}</p>
                  </td>
                  <td className="py-4 px-3">
                    <span
                      className={`font-headline font-bold text-[10px] px-2.5 py-0.5 rounded-full capitalize ${
                        ev.status === 'happening_today'
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                          : ev.status === 'open'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {ev.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    {ev.isVerified ? (
                      <span className="text-primary font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="text-on-surface-variant font-medium">Sample</span>
                    )}
                  </td>
                  <td className="py-4 px-3 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(ev)}
                      className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors"
                      title="Edit Event"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(ev.id, ev.title)}
                      className="p-2 rounded-lg bg-error/10 hover:bg-error/20 text-error transition-colors"
                      title="Delete Event"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-surface border border-outline-variant/40 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh] space-y-5">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="font-display text-2xl sm:text-3xl text-on-surface uppercase">
              {editingEventId ? 'Edit SRM Event' : 'Create New SRM Event'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-headline font-bold uppercase text-secondary">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. SRM AI Hackathon 2026"
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EventCategory)}
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-3 py-2.5 text-xs font-headline font-bold text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="technical">Technical</option>
                    <option value="competitions">Competitions</option>
                    <option value="cultural">Cultural</option>
                    <option value="sports">Sports &amp; Gaming</option>
                    <option value="clubs">Club Recruitment</option>
                    <option value="workshops">Workshops</option>
                    <option value="entrepreneurship">Entrepreneurship</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as EventStatus)}
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-3 py-2.5 text-xs font-headline font-bold text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="open">Open</option>
                    <option value="happening_today">Happening Today</option>
                    <option value="closing_soon">Closing Soon</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Date (YYYY-MM-DD)
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Time Schedule
                  </label>
                  <input
                    type="text"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="e.g. 10:00 AM - 04:00 PM"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Campus Venue
                  </label>
                  <input
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g. SRM Tech Park 6th Floor Lab"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Organizer / Club
                  </label>
                  <input
                    type="text"
                    required
                    value={organizer}
                    onChange={(e) => setOrganizer(e.target.value)}
                    placeholder="e.g. SRM ACM Chapter"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-headline font-bold uppercase text-secondary">
                  Short Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summary of the event..."
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl p-3 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="font-headline font-bold uppercase text-secondary">
                  Banner Image URL
                </label>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Tags (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={tagsStr}
                    onChange={(e) => setTagsStr(e.target.value)}
                    placeholder="AI, Coding, Hackathon"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-headline font-bold uppercase text-secondary">
                    Eligibility
                  </label>
                  <input
                    type="text"
                    value={eligibility}
                    onChange={(e) => setEligibility(e.target.value)}
                    placeholder="All SRM Students"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-2xl px-4 py-2.5 text-xs font-headline text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="verified-checkbox"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  className="rounded text-primary focus:ring-primary h-4 w-4"
                />
                <label htmlFor="verified-checkbox" className="font-headline font-bold text-on-surface cursor-pointer">
                  Mark as Verified SRM Campus Event
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-surface-container hover:bg-surface-container-high text-on-surface font-headline font-bold text-xs px-5 py-2.5 rounded-full"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-on-primary font-headline font-bold text-xs px-6 py-2.5 rounded-full shadow"
                >
                  {editingEventId ? 'Save Changes' : 'Publish Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
