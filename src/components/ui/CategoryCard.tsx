'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Laptop,
  FileText,
  Ticket,
  Handshake,
  Home,
  Gift,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import { Category } from '@/types/database';

interface CategoryCardProps {
  category: Category;
  variant?: 'normal' | 'featured' | 'compact';
}

export default function CategoryCard({ category, variant = 'normal' }: CategoryCardProps) {
  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'menu_book':
        return <BookOpen className="w-8 h-8" />;
      case 'devices':
        return <Laptop className="w-8 h-8" />;
      case 'edit_document':
        return <FileText className="w-8 h-8" />;
      case 'local_activity':
        return <Ticket className="w-8 h-8" />;
      case 'handshake':
        return <Handshake className="w-8 h-8" />;
      case 'bed':
        return <Home className="w-8 h-8" />;
      case 'volunteer_activism':
        return <Gift className="w-8 h-8" />;
      default:
        return <Briefcase className="w-8 h-8" />;
    }
  };

  const getStyleProps = () => {
    switch (category.id) {
      case 'textbooks':
        return 'bg-surface-container-high text-primary border-primary/20 hover:border-primary';
      case 'electronics':
        return 'bg-secondary-fixed/50 text-secondary border-secondary/20 hover:border-secondary';
      case 'notes':
        return 'bg-tertiary-fixed/50 text-tertiary border-tertiary/20 hover:border-tertiary';
      case 'free-finds':
        return 'bg-primary-container text-on-primary-container border-primary-container';
      default:
        return 'bg-surface border-outline-variant/40 text-on-surface hover:border-primary';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: 'spring', damping: 15, stiffness: 300 }}
    >
      <Link
        href={`/browse?category=${category.id}`}
        className={`block p-6 rounded-3xl border shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group ${getStyleProps()}`}
      >
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-2xl bg-surface/60 backdrop-blur-sm group-hover:scale-110 transition-transform">
            {getCategoryIcon(category.icon)}
          </div>
          <div className="w-8 h-8 rounded-full bg-surface/60 backdrop-blur-sm flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:bg-primary group-hover:text-on-primary transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <div>
          <h3 className="font-headline font-extrabold text-xl text-on-surface mb-1">{category.name}</h3>
          {category.description && (
            <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
