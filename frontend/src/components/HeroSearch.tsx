'use strict';
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Building, ChevronRight } from 'lucide-react';

export default function HeroSearch() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (location) params.set('location', location);
    if (type) params.set('type', type);

    router.push(`/properties?${params.toString()}`);
  };

  const indianLocations = [
    { value: '', label: 'All Locations' },
    { value: 'Mohali', label: 'Mohali' },
    { value: 'Kharar', label: 'Kharar' },
    { value: 'Zirakpur', label: 'Zirakpur' },
    { value: 'Chandigarh', label: 'Chandigarh' },
  ];

  const propertyTypes = [
    { value: '', label: 'All Types' },
    { value: 'plot', label: 'Plot / Land Plot' },
    { value: 'house', label: 'House / Villa' },
    { value: 'commercial', label: 'Commercial Space' },
    { value: 'land', label: 'Agricultural Land' },
  ];

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white p-4 md:p-6 rounded-2xl md:rounded-full shadow-2xl border border-slate-100 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 items-center"
    >
      {/* Keyword Search */}
      <div className="relative">
        <label className="sr-only">Search Keyword</label>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-teal-600" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search villa, land..."
          className="w-full pl-10 pr-3 py-3 md:py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl md:rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
        />
      </div>

      {/* Location Filter */}
      <div className="relative">
        <label className="sr-only">Select Location</label>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <MapPin className="h-5 w-5 text-teal-600" />
        </div>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full pl-10 pr-3 py-3 md:py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl md:rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold text-slate-700 appearance-none cursor-pointer"
        >
          {indianLocations.map((loc) => (
            <option key={loc.value} value={loc.value}>
              {loc.label}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type Filter */}
      <div className="relative">
        <label className="sr-only">Select Type</label>
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Building className="h-5 w-5 text-teal-600" />
        </div>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full pl-10 pr-3 py-3 md:py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl md:rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-semibold text-slate-700 appearance-none cursor-pointer"
        >
          {propertyTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {/* Search Submit Button */}
      <div>
        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-sm py-4 md:py-3.5 px-6 rounded-xl md:rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <span>Find Property</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
