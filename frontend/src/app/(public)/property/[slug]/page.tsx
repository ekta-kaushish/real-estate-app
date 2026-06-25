'use strict';

import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Maximize2, BedDouble, Bath, Phone, MessageSquare, Check, ArrowLeft, Video } from 'lucide-react';

import PropertyGallery from '../../../../components/PropertyGallery';
import PropertyMap from '../../../../components/PropertyMap';
import PropertyInquiryForm from '../../../../components/PropertyInquiryForm';
import PropertyCard from '../../../../components/PropertyCard';
import JsonLd from '../../../../components/JsonLd';
import { API_BASE_URL } from '../../../../config/api';
import { formatPrice, formatArea } from '../../../../utils/format';

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPropertyDetails(slug: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/properties/slug/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

async function getSimilarProperties(slug: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/properties/similar/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch (e) {
    return [];
  }
}

// Generate Dynamic Metadata for Technical SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyDetails(slug);
  
  if (!property) {
    return {
      title: 'Property Not Found',
    };
  }

  const cleanDescription = property.description
    ? property.description.substring(0, 155) + '...'
    : 'View this verified property listing on Prime Lands & Homes.';

  return {
    title: property.title,
    description: cleanDescription,
    alternates: {
      canonical: `/property/${slug}`,
    },
    openGraph: {
      title: `${property.title} | Prime Lands & Homes`,
      description: cleanDescription,
      url: `http://localhost:3000/property/${slug}`,
      type: 'website',
      images: property.images && property.images.length > 0
        ? [{ url: property.images[0], width: 800, height: 600, alt: property.title }]
        : [],
    },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = await getPropertyDetails(slug);

  if (!property) {
    notFound();
  }

  const similar = await getSimilarProperties(slug);

  const typeLabels: Record<string, string> = {
    plot: 'Residential Plot',
    house: 'House/Villa',
    commercial: 'Commercial Space',
    land: 'Agricultural Land',
  };

  // Structured Data Schema
  const realEstateSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    'name': property.title,
    'url': `http://localhost:3000/property/${property.slug}`,
    'description': property.description,
    'image': property.images,
    'datePosted': property.createdAt,
    'offers': {
      '@type': 'Offer',
      'price': property.price,
      'priceCurrency': 'INR',
    },
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': property.address || '',
      'addressLocality': property.location,
      'addressCountry': 'IN',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'http://localhost:3000' },
      { '@type': 'ListItem', 'position': 2, 'name': 'Properties', 'item': 'http://localhost:3000/properties' },
      { '@type': 'ListItem', 'position': 3, 'name': property.title, 'item': `http://localhost:3000/property/${property.slug}` },
    ],
  };

  const whatsappMessage = encodeURIComponent(`Hi Prime Lands & Homes, I want to inquire about "${property.title}" (Slug: ${property.slug}) listed for ${formatPrice(property.price)}.`);
  const whatsappUrl = `https://wa.me/919999999999?text=${whatsappMessage}`;

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Schema Mappings */}
      <JsonLd schema={realEstateSchema} />
      <JsonLd schema={breadcrumbSchema} />

      {/* Back Button */}
      <div className="mb-6">
        <Link
          href="/properties"
          className="inline-flex items-center space-x-1.5 text-slate-500 hover:text-primary text-sm font-bold transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Properties catalog</span>
        </Link>
      </div>

      {/* Hero Details Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8 gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-primary/10 text-primary font-bold text-xs uppercase tracking-wider px-2.5 py-1 rounded">
              {typeLabels[property.type] || property.type}
            </span>
            <span className={`text-white font-bold text-xs uppercase tracking-wider px-2.5 py-1 rounded ${
              property.status === 'available' ? 'bg-teal-600' : 'bg-rose-600'
            }`}>
              {property.status === 'available' ? 'Available' : 'Sold'}
            </span>
            {property.isFeatured && (
              <span className="bg-amber-500 text-white font-bold text-xs uppercase tracking-wider px-2.5 py-1 rounded">
                Featured
              </span>
            )}
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-secondary tracking-tight">
            {property.title}
          </h1>
          <div className="flex items-center text-slate-500 text-sm">
            <MapPin className="h-4 w-4 text-primary shrink-0 mr-1" />
            <span>{property.address || property.location}</span>
          </div>
        </div>

        <div className="text-left lg:text-right shrink-0 mt-2 lg:mt-0">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Sale Price</p>
          <h2 className="text-3xl md:text-4xl font-black text-teal-600 mt-1">
            {formatPrice(property.price)}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Gallery Component */}
          <PropertyGallery images={property.images} title={property.title} />

          {/* Core Specifications */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Area Size</span>
              <div className="flex items-center space-x-1.5 text-secondary font-bold text-base md:text-lg">
                <Maximize2 className="h-5 w-5 text-primary shrink-0" />
                <span>{formatArea(property.area)}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Bedrooms</span>
              <div className="flex items-center space-x-1.5 text-secondary font-bold text-base md:text-lg">
                <BedDouble className="h-5 w-5 text-primary shrink-0" />
                <span>{property.bedrooms > 0 ? `${property.bedrooms} BHK` : 'N/A'}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Bathrooms</span>
              <div className="flex items-center space-x-1.5 text-secondary font-bold text-base md:text-lg">
                <Bath className="h-5 w-5 text-primary shrink-0" />
                <span>{property.bathrooms > 0 ? property.bathrooms : 'N/A'}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Possession</span>
              <div className="flex items-center space-x-1.5 text-secondary font-extrabold text-base md:text-lg">
                <span className="capitalize">{property.status === 'available' ? 'Immediate' : 'Closed'}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-secondary">Property Description</h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {property.description || 'No description provided.'}
            </p>
          </div>

          {/* Amenities Checklist */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-secondary">Amenities &amp; Features</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((amenity: string, idx: number) => (
                  <div key={idx} className="flex items-center space-x-2 text-slate-600 text-sm font-semibold">
                    <div className="bg-emerald-50 text-emerald-600 p-1 rounded-full shrink-0">
                      <Check className="h-4.5 w-4.5" />
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Walkthrough (if present) */}
          {property.videos && property.videos.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-secondary flex items-center space-x-2">
                <Video className="h-5 w-5 text-primary" />
                <span>Video Walkthrough</span>
              </h3>
              
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-950 aspect-video relative shadow-md">
                <video
                  src={property.videos[0]}
                  controls
                  className="w-full h-full object-contain"
                  preload="metadata"
                ></video>
              </div>
            </div>
          )}

          {/* Map Location */}
          <PropertyMap latitude={property.latitude} longitude={property.longitude} title={property.title} />

        </div>

        {/* Right Column Inquiry Bar */}
        <div className="space-y-6">
          {/* Quick Connect Panel */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-secondary">Interested in this property?</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Get in touch with the local property dealer directly via phone call or instant WhatsApp chat.
            </p>
            
            <div className="flex flex-col gap-3">
              {/* Call Now */}
              <a
                href="tel:+919999999999"
                className="bg-primary hover:bg-primary-hover text-white text-center font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all duration-200"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>Call Dealer Now</span>
              </a>
              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white text-center font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all duration-200"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Inline Inquiry Form */}
          <PropertyInquiryForm propertyId={property._id} propertyTitle={property.title} />

        </div>

      </div>

      {/* Similar Properties */}
      {similar && similar.length > 0 && (
        <section className="mt-16 pt-10 border-t border-slate-200 space-y-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-secondary">Similar Properties You May Like</h3>
            <p className="text-slate-500 text-sm">
              Discover matching listings with similar configurations in nearby local areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similar.map((prop: any) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
