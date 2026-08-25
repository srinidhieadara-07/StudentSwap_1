'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, Building2, PlusCircle, Globe } from 'lucide-react';
import { POPULAR_UNIVERSITIES, University } from '@/lib/data/universities';

interface CollegeSearchSelectProps {
  value: string;
  onChange: (collegeName: string, domainHint?: string) => void;
  required?: boolean;
  className?: string;
  placeholder?: string;
}

export default function CollegeSearchSelect({
  value,
  onChange,
  required = false,
  className = '',
  placeholder = 'Select your SRM University campus...',
}: CollegeSearchSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customName, setCustomName] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Determine if initial value corresponds to a predefined university or custom
  useEffect(() => {
    if (value) {
      const match = POPULAR_UNIVERSITIES.find(
        (u) => u.name.toLowerCase() === value.toLowerCase() || u.shortName.toLowerCase() === value.toLowerCase()
      );
      if (!match && value !== '') {
        setIsCustomMode(true);
        setCustomName(value);
      }
    }
  }, [value]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredUniversities = POPULAR_UNIVERSITIES.filter((uni) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      uni.name.toLowerCase().includes(q) ||
      uni.shortName.toLowerCase().includes(q) ||
      (uni.state && uni.state.toLowerCase().includes(q)) ||
      uni.country.toLowerCase().includes(q) ||
      uni.popularDomains.some((d) => d.toLowerCase().includes(q))
    );
  });

  const handleSelectUniversity = (uni: University) => {
    setIsCustomMode(false);
    setCustomName('');
    onChange(uni.name, uni.popularDomains[0]);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleSelectCustom = () => {
    setIsCustomMode(true);
    setIsOpen(false);
    setCustomName(searchQuery);
    onChange(searchQuery || 'SRM Institute of Science and Technology');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomName(val);
    onChange(val);
  };

  return (
    <div className={`relative space-y-2 ${className}`} ref={containerRef}>
      {!isCustomMode ? (
        <div>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-surface border border-outline-variant/40 rounded-2xl px-4 py-3 text-sm font-headline text-left flex items-center justify-between text-on-surface hover:border-primary transition-colors focus:outline-none focus:border-primary shadow-sm"
          >
            <div className="flex items-center gap-2.5 truncate">
              <Building2 className="w-4 h-4 text-primary shrink-0" />
              <span className={value ? 'text-on-surface font-semibold truncate' : 'text-on-surface-variant/60 truncate'}>
                {value || placeholder}
              </span>
            </div>
            <ChevronDown className={`w-4 h-4 text-on-surface-variant transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {isOpen && (
            <div className="absolute z-50 left-0 right-0 mt-2 bg-surface-container-low border border-outline-variant/40 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-lg animate-in fade-in zoom-in-95 duration-150">
              {/* Search Bar Input */}
              <div className="p-3 border-b border-outline-variant/20 bg-surface">
                <div className="relative">
                  <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search your SRM campus (e.g. KTR, Ramapuram, AP)..."
                    className="w-full bg-surface-container-high border-none rounded-xl pl-10 pr-4 py-2 text-xs font-headline text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
              </div>

              {/* List of Colleges */}
              <div className="max-h-60 overflow-y-auto divide-y divide-outline-variant/10 p-1.5">
                {filteredUniversities.length > 0 ? (
                  filteredUniversities.map((uni) => {
                    const isSelected = value === uni.name;
                    return (
                      <button
                        key={uni.id}
                        type="button"
                        onClick={() => handleSelectUniversity(uni)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-headline transition-colors flex items-center justify-between group ${
                          isSelected ? 'bg-primary text-on-primary font-bold' : 'hover:bg-surface text-on-surface'
                        }`}
                      >
                        <div className="flex flex-col truncate pr-2">
                          <span className="font-bold text-sm truncate">{uni.name}</span>
                          <span className={`text-[10px] ${isSelected ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
                            {uni.state ? `${uni.state}, ` : ''}{uni.country} • {uni.popularDomains.join(', ')}
                          </span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })
                ) : (
                  <div className="p-4 text-center text-xs text-on-surface-variant">
                    No matching SRM campuses found.
                  </div>
                )}
              </div>

              {/* Special Option: Custom SRM Campus / Department */}
              <div className="p-2 border-t border-outline-variant/20 bg-surface-container-high/60">
                <button
                  type="button"
                  onClick={handleSelectCustom}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-secondary-container hover:bg-secondary/20 text-on-secondary-container text-xs font-headline font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Other SRM Department / Campus (Type custom name)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Custom Typing Mode */
        <div className="space-y-2">
          <div className="relative">
            <Building2 className="w-4 h-4 text-primary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required={required}
              value={customName}
              onChange={handleCustomChange}
              placeholder="Enter your SRM campus or school name..."
              className="w-full bg-surface border border-primary rounded-2xl pl-11 pr-24 py-3 text-sm font-headline text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              type="button"
              onClick={() => {
                setIsCustomMode(false);
                setCustomName('');
                onChange('');
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-headline font-bold text-primary hover:underline px-2 py-1 bg-primary/10 rounded-lg"
            >
              Choose from list
            </button>
          </div>
          <p className="text-[11px] text-on-surface-variant flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-secondary" />
            <span>Exclusive to SRM University students with verified institutional emails.</span>
          </p>
        </div>
      )}
    </div>
  );
}
