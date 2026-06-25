'use strict';

import React from 'react';
import Link from 'next/link';
import { MapPin, Maximize, BedDouble, Bath, Phone, MessageSquare } from 'lucide-react';
import { formatPrice, formatArea } from '../utils/format';

interface PropertyCardProps {
  property: {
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
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const {
    title,
    slug,
    type,
    price,
    location,
    area,
    bedrooms,
    bathrooms,
    images,
    status,
    isFeatured,
  } = property;

  const mainImage = images && images.length > 0
    ? images[0]
    : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'; // fallback

  const typeLabels: Record<string, string> = {
    plot: 'Residential Plot',
    house: 'House/Villa',
    commercial: 'Commercial Property',
    land: 'Agricultural Land',
  };

  const whatsappMessage = encodeURIComponent(`Hi Prime Lands & Homes, I am interested in "${title}" (Ref: ${slug}) priced at ${formatPrice(price)}. Please share more details.`);
  const whatsappUrl = `https://wa.me/919999999999?text=${whatsappMessage}`;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative group">
      
      {/* Top Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        {isFeatured && (
          <span className="bg-amber-500 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
            Featured
          </span>
        )}
        <span className={`font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-md shadow-md text-white ${
          status === 'available' ? 'bg-teal-600' : 'bg-rose-600'
        }`}>
          {status === 'available' ? 'Available' : 'Sold'}
        </span>
      </div>

      {/* Property Type Badge (Overlay bottom-left of image) */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={mainImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-md">
          {typeLabels[type] || type}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Price */}
        <h3 className="text-2xl font-extrabold text-teal-600 mb-1">
          {formatPrice(price)}
        </h3>

        {/* Title */}
        <Link href={`/property/${slug}`} className="hover:text-teal-600 transition-colors">
          <h4 className="text-lg font-bold text-secondary line-clamp-1 mb-2">
            {title}
          </h4>
        </Link>

        {/* Location */}
        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin className="h-4 w-4 text-primary shrink-0 mr-1" />
          <span className="line-clamp-1">{location}</span>
        </div>

        {/* Specs Strip */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-slate-600 text-xs font-semibold mb-5">
          <div className="flex items-center space-x-1 justify-center">
            <Maximize className="h-4 w-4 text-primary shrink-0" />
            <span>{formatArea(area)}</span>
          </div>
          {bedrooms > 0 ? (
            <div className="flex items-center space-x-1 justify-center border-x border-slate-100">
              <BedDouble className="h-4 w-4 text-primary shrink-0" />
              <span>{bedrooms} BHK</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1 justify-center border-x border-slate-100 text-slate-400">
              <span>N/A Bed</span>
            </div>
          )}
          {bathrooms > 0 ? (
            <div className="flex items-center space-x-1 justify-center">
              <Bath className="h-4 w-4 text-primary shrink-0" />
              <span>{bathrooms} Bath</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1 justify-center text-slate-400">
              <span>N/A Bath</span>
            </div>
          )}
        </div>

        {/* Action Button & Quick Links */}
        <div className="mt-auto pt-2 grid grid-cols-3 gap-2">
          <Link
            href={`/property/${slug}`}
            className="col-span-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-center font-bold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center"
          >
            View Details
          </Link>
          <a
            href="tel:+919999999999"
            className="col-span-1 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center space-x-1"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center space-x-1"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Chat</span>
          </a>
        </div>

      </div>

    </div>
  );
}
