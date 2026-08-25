'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MessageSquare,
  Bookmark,
  PlusCircle,
  User,
  ShieldCheck,
  LogOut,
  Settings,
  Layers,
  CreditCard,
  HelpCircle,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/context/ChatContext';
import { useListings } from '@/context/ListingsContext';
import SearchModal from '@/components/ui/SearchModal';

export default function Navbar() {
  const pathname = usePathname();
  const { user, isVerified, logout, toggleMockUser } = useAuth();
  const { unreadTotal } = useChat();
  const { savedListingIds } = useListings();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Marketplace', href: '/browse' },
    { name: 'Events', href: '/events' },
    { name: 'Clubs', href: '/clubs' },
    { name: 'Campus News', href: '/news' },
    { name: 'Dashboard', href: '/dashboard' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-md group-hover:scale-105 group-hover:rotate-12 transition-all duration-300">
              <span className="font-display text-2xl tracking-tighter">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl md:text-4xl text-primary tracking-tight leading-none">
                StudentSwap
              </span>
              <span className="text-[10px] font-headline font-bold text-secondary uppercase tracking-widest leading-tight">
                SRM Campus Network
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-headline font-bold text-sm transition-all duration-200 hover:text-primary ${
                    isActive
                      ? 'text-primary border-b-2 border-primary pb-1'
                      : 'text-on-surface-variant hover:-translate-y-0.5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2.5 md:gap-3.5">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-10 h-10 rounded-full bg-surface-container hover:bg-primary-container hover:text-on-primary-container text-on-surface flex items-center justify-center transition-all duration-200 shadow-sm"
              aria-label="Search listings"
              id="search-button"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Saved Bookmarks */}
            <Link
              href="/dashboard"
              className="relative w-10 h-10 rounded-full bg-surface-container hover:bg-primary-container hover:text-on-primary-container text-on-surface flex items-center justify-center transition-all duration-200 shadow-sm"
              aria-label="Saved items"
              id="saved-button"
            >
              <Bookmark className="w-5 h-5" />
              {savedListingIds.size > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-on-secondary text-[11px] font-bold rounded-full flex items-center justify-center shadow">
                  {savedListingIds.size}
                </span>
              )}
            </Link>

            {/* Inbox / Chat with Badge */}
            <Link
              href="/inbox"
              className="relative w-10 h-10 rounded-full bg-surface-container hover:bg-primary-container hover:text-on-primary-container text-on-surface flex items-center justify-center transition-all duration-200 shadow-sm"
              aria-label="Inbox messages"
              id="inbox-button"
            >
              <MessageSquare className="w-5 h-5" />
              {unreadTotal > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-on-primary text-[11px] font-bold rounded-full flex items-center justify-center animate-bounce shadow">
                  {unreadTotal}
                </span>
              )}
            </Link>

            {/* Explore Events CTA */}
            <Link
              href="/events"
              className="hidden sm:inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary/90 font-headline font-bold text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              id="explore-events-nav-btn"
            >
              <Sparkles className="w-4 h-4" />
              <span>Explore Events</span>
            </Link>

            {/* User Account / Profile Menu */}
            <div className="relative">
              {user ? (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors border border-outline-variant/40"
                  id="user-menu-btn"
                  aria-label="Open user profile menu"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                    ) : (
                      user.full_name.slice(0, 1)
                    )}
                  </div>
                  <span className="hidden md:inline font-headline font-bold text-xs max-w-[100px] truncate text-on-surface pr-1">
                    {user.full_name.split(' ')[0]}
                  </span>
                </button>
              ) : (
                <Link
                  href="/auth/login"
                  className="bg-primary text-on-primary font-headline font-bold text-xs px-4 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-sm"
                >
                  Sign In
                </Link>
              )}

              {/* User Dropdown Menu */}
              <AnimatePresence>
                {isUserMenuOpen && user && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-72 bg-surface rounded-3xl shadow-2xl border border-outline-variant/40 p-3 z-50"
                  >
                    {/* User Header */}
                    <div className="p-3 bg-surface-container-low rounded-2xl mb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-headline font-bold text-sm text-on-surface truncate">
                          {user.full_name}
                        </span>
                        {isVerified && (
                          <span
                            className="inline-flex items-center text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                            title="Verified College Student"
                          >
                            <ShieldCheck className="w-3 h-3 mr-0.5" />
                            Verified
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant truncate">{user.email}</p>
                      <p className="text-[11px] font-medium text-secondary mt-1 truncate">{user.college}</p>
                    </div>

                    {/* Navigation Items */}
                    <div className="space-y-0.5 text-sm font-headline font-medium text-on-surface">
                      <Link
                        href="/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container transition-colors font-bold text-primary"
                      >
                        <User className="w-4 h-4 text-primary" />
                        <span>Student Dashboard</span>
                      </Link>
                      <Link
                        href="/admin/events"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container transition-colors"
                      >
                        <Settings className="w-4 h-4 text-secondary" />
                        <span>Event Admin Panel</span>
                      </Link>
                      <Link
                        href="/browse"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container transition-colors"
                      >
                        <Layers className="w-4 h-4 text-tertiary" />
                        <span>Campus Marketplace</span>
                      </Link>
                      <Link
                        href="/my-listings"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container transition-colors"
                      >
                        <Layers className="w-4 h-4 text-outline" />
                        <span>My Marketplace Listings</span>
                      </Link>
                      <Link
                        href="/safety"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container transition-colors"
                      >
                        <HelpCircle className="w-4 h-4 text-on-surface-variant" />
                        <span>Campus Safety Guide</span>
                      </Link>
                    </div>

                    <div className="border-t border-outline-variant/30 my-2 pt-2 space-y-1">
                      {/* Demo User Switcher Button */}
                      <button
                        onClick={() => {
                          toggleMockUser();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-secondary hover:bg-secondary-fixed/30 rounded-xl transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5" /> Switch Demo Mode
                        </span>
                      </button>

                      {/* Logout */}
                      <button
                        onClick={() => {
                          logout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm font-headline font-medium text-error hover:bg-error-container/30 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-outline-variant/30 bg-surface px-6 py-6 overflow-hidden"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-headline font-bold text-lg text-on-surface hover:text-primary py-1"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <Link
                    href="/events"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary font-headline font-bold py-3 rounded-full shadow"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Explore SRM Events</span>
                  </Link>
                  <Link
                    href="/listings/new"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 bg-surface-container hover:bg-surface-container-high text-primary font-headline font-bold py-3 rounded-full border border-outline-variant/40"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Post Marketplace Listing</span>
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
