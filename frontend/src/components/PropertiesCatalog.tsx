'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Grid, List, Search, MapPin, Building, Landmark, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, X, Phone, MessageSquare } from 'lucide-react';
import { API_BASE_URL } from '../config/api';
import PropertyCard from './PropertyCard';
import { formatPrice, formatArea } from '../utils/format';

interface Property {
  _id: string;
  title: string;
  slug: string;
  type: string;
  price: number;
  location: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  status: string;
  isFeatured: boolean;
  address?: string;
  description?: string;
}

export default function PropertiesCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // State for properties response
  const [properties, setProperties] = useState<Property[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Layout View mode
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filters State (bound to URL search parameters)
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') || '');
  const [minArea, setMinArea] = useState(searchParams.get('minArea') || '');
  const [maxArea, setMaxArea] = useState(searchParams.get('maxArea') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'latest');

  // Trigger data fetch when URL search params change
  useEffect(() => {
    fetchProperties();
  }, [searchParams]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(searchParams.toString());
      if (!query.has('limit')) query.set('limit', '9');
      
      const res = await fetch(`${API_BASE_URL}/properties?${query.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch');
      
      const data = await res.json();
      setProperties(data.items);
      setTotalItems(data.total);
      setTotalPages(data.totalPages);
      setCurrentPage(data.page);
    } catch (e) {
      console.error('Error fetching properties catalog:', e);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (customPage?: number) => {
    const params = new URLSearchParams();
    
    if (search) params.set('search', search);
    if (type) params.set('type', type);
    if (location) params.set('location', location);
    if (status) params.set('status', status);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (bedrooms) params.set('bedrooms', bedrooms);
    if (minArea) params.set('minArea', minArea);
    if (maxArea) params.set('maxArea', maxArea);
    if (sort) params.set('sort', sort);
    
    // Default page to 1 on new filter apply, unless explicitly changing pages
    const targetPage = customPage !== undefined ? customPage : 1;
    params.set('page', targetPage.toString());

    router.push(`/properties?${params.toString()}`);
    setShowMobileFilters(false);
  };

  const resetFilters = () => {
    setSearch('');
    setType('');
    setLocation('');
    setStatus('');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('');
    setMinArea('');
    setMaxArea('');
    setSort('latest');
    router.push('/properties');
    setShowMobileFilters(false);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      applyFilters(page);
    }
  };

  const locations = ['Mohali', 'Kharar', 'Zirakpur', 'Chandigarh'];
  const types = [
    { value: 'plot', label: 'Plot / Land' },
    { value: 'house', label: 'House / Villa' },
    { value: 'commercial', label: 'Commercial Space' },
    { value: 'land', label: 'Agricultural Land' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-secondary">Verified Property Catalog</h1>
          <p className="text-slate-500 text-sm mt-1">
            Showing {totalItems} verified listings in Chandigarh Tricity area.
          </p>
        </div>

        {/* Layout Mode & Sort controls */}
        <div className="flex items-center space-x-3 self-end md:self-auto">
          {/* View switcher */}
          <div className="bg-white border border-slate-200 rounded-lg p-1 flex space-x-1 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-primary text-white' : 'text-slate-500 hover:text-secondary'
              }`}
              title="Grid View"
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'list' ? 'bg-primary text-white' : 'text-slate-500 hover:text-secondary'
              }`}
              title="List View"
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Sort dropdown */}
          <div className="relative bg-white border border-slate-200 rounded-lg shadow-sm px-3 py-2 flex items-center space-x-2">
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                // Immediately apply sort parameter change
                const params = new URLSearchParams(searchParams.toString());
                params.set('sort', e.target.value);
                params.set('page', '1');
                router.push(`/properties?${params.toString()}`);
              }}
              className="text-sm font-semibold text-slate-700 focus:outline-none bg-transparent cursor-pointer"
            >
              <option value="latest">Sort: Latest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="md:hidden bg-primary text-white p-2 rounded-lg flex items-center space-x-1.5 text-sm font-bold shadow-md cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Filters Panel - Desktop */}
        <aside className="hidden lg:block bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h3 className="font-extrabold text-secondary flex items-center space-x-1.5">
              <SlidersHorizontal className="h-4.5 w-4.5 text-primary" />
              <span>Search Filters</span>
            </h3>
            <button onClick={resetFilters} className="text-xs font-bold text-slate-400 hover:text-primary transition-colors cursor-pointer">
              Reset All
            </button>
          </div>

          {/* Keyword Search */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Keyword</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Title, description..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Property Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Property Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
            >
              <option value="">All Types</option>
              {types.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Property Status */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Property Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
            >
              <option value="">All Statuses</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </select>
          </div>

          {/* Bedrooms */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Bedrooms (BHK)</label>
            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
            >
              <option value="">Any</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
              <option value="5">5+ BHK</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Price Range (INR)</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min ₹"
                className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
              />
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max ₹"
                className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Area Range */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary uppercase tracking-wider">Area Range (Sq. Ft.)</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={minArea}
                onChange={(e) => setMinArea(e.target.value)}
                placeholder="Min Sq.Ft"
                className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary text-xs"
              />
              <input
                type="number"
                value={maxArea}
                onChange={(e) => setMaxArea(e.target.value)}
                placeholder="Max Sq.Ft"
                className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary text-xs"
              />
            </div>
          </div>

          {/* Apply Button */}
          <button
            onClick={() => applyFilters()}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-sm py-2.5 rounded-lg shadow-md transition-colors cursor-pointer"
          >
            Apply Filters
          </button>
        </aside>

        {/* Right Properties List */}
        <main className="lg:col-span-3 space-y-8">
          {loading ? (
            // Shimmer loader
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-slate-200 h-96 rounded-2xl"></div>
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <Landmark className="h-12 w-12 text-slate-300 mx-auto" />
              <h3 className="text-xl font-bold text-secondary">No Properties Found</h3>
              <p className="text-slate-500 max-w-md mx-auto text-sm">
                We couldn&apos;t find any properties matching your exact filters. Try broadening your price range, choosing another location, or resetting filters.
              </p>
              <button
                onClick={resetFilters}
                className="bg-primary hover:bg-primary-hover text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-sm cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((prop) => (
                <PropertyCard key={prop._id} property={prop} />
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-6">
              {properties.map((prop) => {
                const mainImage = prop.images && prop.images.length > 0
                  ? prop.images[0]
                  : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80';
                
                const whatsappMessage = encodeURIComponent(`Hi Prime Lands & Homes, I am interested in "${prop.title}" priced at ${formatPrice(prop.price)}. Please share details.`);
                const whatsappUrl = `https://wa.me/919999999999?text=${whatsappMessage}`;

                return (
                  <div key={prop._id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-shadow duration-300 group">
                    <div className="relative w-full md:w-80 h-52 shrink-0 bg-slate-100">
                      <img src={mainImage} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-0.5 rounded">
                        {prop.isFeatured && <span className="text-amber-400 mr-1">★</span>}
                        {prop.type.toUpperCase()}
                      </div>
                      <div className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2.5 py-0.5 rounded ${
                        prop.status === 'available' ? 'bg-teal-600' : 'bg-rose-600'
                      }`}>
                        {prop.status === 'available' ? 'Available' : 'Sold'}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col justify-between flex-grow">
                      <div>
                        <div className="flex justify-between items-start mb-2 gap-2">
                          <Link href={`/property/${prop.slug}`} className="hover:text-primary">
                            <h3 className="text-lg font-bold text-secondary line-clamp-1">{prop.title}</h3>
                          </Link>
                          <span className="text-xl font-extrabold text-teal-600 whitespace-nowrap">{formatPrice(prop.price)}</span>
                        </div>
                        <div className="flex items-center text-slate-500 text-xs mb-3">
                          <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mr-1" />
                          <span>{prop.location}</span>
                        </div>
                        <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-4">{prop.description}</p>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 pt-4 gap-4 mt-auto">
                        <div className="flex items-center space-x-6 text-slate-600 text-xs font-semibold">
                          <span>Area: <strong className="text-secondary">{formatArea(prop.area)}</strong></span>
                          {prop.bedrooms > 0 && <span>Beds: <strong className="text-secondary">{prop.bedrooms} BHK</strong></span>}
                          {prop.bathrooms > 0 && <span>Baths: <strong className="text-secondary">{prop.bathrooms}</strong></span>}
                        </div>

                        <div className="flex space-x-2 shrink-0">
                          <Link href={`/property/${prop.slug}`} className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors">
                            Details
                          </Link>
                          <a href="tel:+919999999999" className="bg-teal-50 hover:bg-teal-100 text-teal-700 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1">
                            <Phone className="h-3 w-3" />
                            <span>Call</span>
                          </a>
                          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1">
                            <MessageSquare className="h-3 w-3" />
                            <span>Chat</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 pt-6">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center space-x-1 text-slate-500 hover:text-secondary font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
                <span>Prev</span>
              </button>
              <div className="flex space-x-1">
                {[...Array(totalPages)].map((_, i) => {
                  const pNum = i + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => handlePageChange(pNum)}
                      className={`w-9 h-9 rounded-lg font-bold text-sm transition-colors cursor-pointer ${
                        currentPage === pNum
                          ? 'bg-primary text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center space-x-1 text-slate-500 hover:text-secondary font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Slide-out Mobile Filters Menu */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white w-80 h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-250">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h3 className="font-extrabold text-secondary flex items-center space-x-1.5">
                  <SlidersHorizontal className="h-4.5 w-4.5 text-primary" />
                  <span>Filters</span>
                </h3>
                <button onClick={() => setShowMobileFilters(false)} className="text-slate-400 hover:text-secondary cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Keyword Search */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Keyword</label>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Title..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
                >
                  <option value="">All Types</option>
                  {types.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
                >
                  <option value="">All Locations</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
                >
                  <option value="">All Statuses</option>
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                </select>
              </div>

              {/* Bedrooms */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Bedrooms</label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary font-semibold text-slate-700"
                >
                  <option value="">Any</option>
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                  <option value="5">5+ BHK</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Price Range</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min"
                    className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                  />
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max"
                    className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Area Range */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-secondary uppercase tracking-wider">Area Range</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={minArea}
                    onChange={(e) => setMinArea(e.target.value)}
                    placeholder="Min Sq.Ft"
                    className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary text-xs"
                  />
                  <input
                    type="number"
                    value={maxArea}
                    onChange={(e) => setMaxArea(e.target.value)}
                    placeholder="Max Sq.Ft"
                    className="w-full px-2.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex space-x-2 mt-4">
              <button
                onClick={resetFilters}
                className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 rounded-lg transition-colors cursor-pointer"
              >
                Reset All
              </button>
              <button
                onClick={() => applyFilters()}
                className="w-1/2 bg-primary hover:bg-primary-hover text-white font-bold text-xs py-3 rounded-lg shadow-md transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
