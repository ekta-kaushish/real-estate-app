'use strict';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, BadgeDollarSign, Landmark, Star, Quote } from 'lucide-react';

import PropertyCard from '../../components/PropertyCard';
import HeroSearch from '../../components/HeroSearch';
import HomeContactForm from '../../components/HomeContactForm';
import JsonLd from '../../components/JsonLd';
import { API_BASE_URL } from '../../config/api';

// Fallback mock properties to prevent build crashes if backend is offline during build
const MOCK_PROPERTIES = [
  {
    _id: 'mock1',
    title: '3 BHK Modern Luxury Villa',
    slug: '3-bhk-modern-luxury-villa-kharar',
    type: 'house',
    price: 7500000,
    location: 'Sunny Enclave, Kharar',
    area: 1800,
    bedrooms: 3,
    bathrooms: 3,
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'],
    status: 'available',
    isFeatured: true,
  },
  {
    _id: 'mock2',
    title: 'Residential Plot in Sector 82',
    slug: 'residential-plot-sector-82-mohali',
    type: 'plot',
    price: 12000000,
    location: 'JLPL Sector 82, Mohali',
    area: 1800,
    bedrooms: 0,
    bathrooms: 0,
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'],
    status: 'available',
    isFeatured: true,
  },
  {
    _id: 'mock3',
    title: 'Prime Commercial Office Space',
    slug: 'prime-commercial-office-space-sector-17',
    type: 'commercial',
    price: 25000000,
    location: 'Sector 17, Chandigarh',
    area: 1500,
    bedrooms: 0,
    bathrooms: 2,
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'],
    status: 'available',
    isFeatured: true,
  }
];

async function getFeaturedProperties() {
  try {
    const res = await fetch(`${API_BASE_URL}/properties/featured`, { next: { revalidate: 60 } });
    if (!res.ok) return MOCK_PROPERTIES;
    return await res.json();
  } catch (e) {
    return MOCK_PROPERTIES;
  }
}

async function getLatestProperties() {
  try {
    const res = await fetch(`${API_BASE_URL}/properties?limit=3`, { next: { revalidate: 60 } });
    if (!res.ok) return { items: MOCK_PROPERTIES.slice(0, 3) };
    return await res.json();
  } catch (e) {
    return { items: MOCK_PROPERTIES.slice(0, 3) };
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProperties();
  const latestData = await getLatestProperties();
  const latest = latestData.items || [];

  // Schema.org LocalBusiness Data
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    'name': 'Prime Lands & Homes',
    'image': 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    'telephone': '+919999999999',
    'email': 'info@primelands.com',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'SCO 12, VIP Road, Near Royal Plaza',
      'addressLocality': 'Zirakpur',
      'addressRegion': 'Punjab',
      'postalCode': '140603',
      'addressCountry': 'IN',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 30.6425,
      'longitude': 76.8262,
    },
    'url': 'http://localhost:3000',
    'priceRange': '₹₹₹',
  };

  const categories = [
    { title: 'Plots', desc: 'Residential & Commercial Plots', count: '12 Listings', type: 'plot', bg: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80' },
    { title: 'Houses / Villas', desc: 'Duplexes & Independent Houses', count: '18 Listings', type: 'house', bg: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80' },
    { title: 'Commercial', desc: 'Showrooms, Shops & Offices', count: '9 Listings', type: 'commercial', bg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80' },
    { title: 'Land', desc: 'Agricultural Land & Farmhouses', count: '6 Listings', type: 'land', bg: 'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <div>
      {/* Schema Injection */}
      <JsonLd schema={localBusinessSchema} />

      {/* Hero Section */}
      <header className="relative bg-slate-900 text-white py-24 md:py-36 overflow-hidden flex items-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <span className="bg-primary/20 text-primary border border-primary/30 font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full inline-block">
            Direct &amp; Transparent Property Deals
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Find Your Dream Property in <span className="text-primary">Chandigarh Tricity</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            Explore verified residential plots, luxury villas, commercial showrooms, and prime agricultural farm lands.
          </p>

          <div className="pt-6 w-full">
            <HeroSearch />
          </div>
        </div>
      </header>

      {/* Property Categories */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
              Browse by Property Category
            </h2>
            <p className="text-slate-500 font-medium leading-relaxed">
              Find exactly what you are looking for. Choose from our curated catalog of plots, luxury villas, commercial spaces, and farm lands.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href={`/properties?type=${cat.type}`}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex items-end p-6 border border-slate-100 hover-lift"
              >
                {/* BG image */}
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url('${cat.bg}')` }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>

                <div className="relative z-10 space-y-1 text-white">
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                  <p className="text-slate-300 text-xs font-semibold">{cat.desc}</p>
                  <div className="text-primary font-bold text-xs pt-2 flex items-center space-x-1">
                    <span>View Listings</span>
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-4">
            <div className="space-y-3 max-w-2xl">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Premium Listings</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
                Featured Properties
              </h2>
              <p className="text-slate-500 font-medium">
                Handpicked premium properties providing the best returns, locations, and architectural designs in the region.
              </p>
            </div>
            <div>
              <Link
                href="/properties?isFeatured=true"
                className="text-primary hover:text-primary-hover font-bold text-sm flex items-center space-x-1 group"
              >
                <span>View All Featured</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.slice(0, 3).map((prop: any) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Background micro grid */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-primary font-bold text-sm uppercase tracking-widest">Our Strengths</span>
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Why Choose Prime Lands &amp; Homes?
            </h2>
            <p className="text-slate-400 font-medium leading-relaxed">
              We stand apart through absolute transparent paperwork, verified land boundaries, and direct dealing between buyer and seller.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: '100% Verified Titles', desc: 'Every house, plot, and agricultural parcel undergoes strict documentation and title deed checks before listing.' },
              { icon: CheckCircle2, title: 'No Hidden Charges', desc: 'Direct owner dealings guarantee no hidden commissions, markup pricing, or unexpected costs.' },
              { icon: BadgeDollarSign, title: 'Best Local Rates', desc: 'Our extensive market footprint in Mohali and Kharar ensures you get verified properties at actual market rates.' },
              { icon: Landmark, title: 'Clear Possession', desc: 'Legal clearance, demarked boundaries, and swift registry assistance are included for all land listings.' },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-primary/50 transition-colors duration-300">
                  <div className="bg-primary/10 text-primary p-3.5 rounded-xl inline-block mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Listings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-4">
            <div className="space-y-3 max-w-2xl">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Recently Added</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
                Latest Properties on Sale
              </h2>
              <p className="text-slate-500 font-medium">
                Browse our recently uploaded listings. Don&apos;t miss out on prime land plots and newly built duplex units.
              </p>
            </div>
            <div>
              <Link
                href="/properties"
                className="text-primary hover:text-primary-hover font-bold text-sm flex items-center space-x-1 group"
              >
                <span>View All Properties</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latest.map((prop: any) => (
              <PropertyCard key={prop._id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-primary font-bold text-sm uppercase tracking-wider">Happy Clients</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
              What Our Clients Say
            </h2>
            <p className="text-slate-500 font-medium">
              Real stories from families, professionals, and investors who bought land plots and homes through us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Dr. Amanpreet Singh', role: 'Home Buyer (Kharar)', text: 'Bought a 3 BHK duplex villa in Sunny Enclave. The deal was clean, the builder details were transparent, and we got possession right on time. Highly recommended!' },
              { name: 'Sardarni Harjit Kaur', role: 'Plot Investor (Sector 82)', text: 'Invested in a residential plot. Prime Lands & Homes verified the land title and helped us close the registry in a single day. Excellent service and zero hassle.' },
              { name: 'Rajesh Malhotra', role: 'Commercial Client (Zirakpur)', text: 'Acquired a prime showroom space on VIP Road. Their understanding of commercial zoning laws and local footfalls helped us get the perfect retail spot.' },
            ].map((test, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm relative hover-lift">
                <Quote className="absolute top-6 right-6 h-10 w-10 text-slate-100" />
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed italic mb-6 relative z-10">
                  &ldquo;{test.text}&rdquo;
                </p>
                <div>
                  <h4 className="font-bold text-secondary text-base">{test.name}</h4>
                  <p className="text-slate-400 text-xs font-semibold">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Info Column */}
            <div className="space-y-6">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Get in Touch</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-secondary leading-tight">
                Let&apos;s Discuss Your Next Dream Property Deal
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed">
                Whether you want to sell agricultural land, buy a commercial showroom, or settle down in a luxury duplex home, we are here to help. Reach out to our local real estate dealer office.
              </p>

              {/* Office Details Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="border border-slate-100 p-5 rounded-xl shadow-sm">
                  <h4 className="font-bold text-secondary mb-1">Call/WhatsApp Us</h4>
                  <p className="text-primary font-extrabold text-lg">
                    <a href="tel:+919999999999">+91 99999 99999</a>
                  </p>
                  <p className="text-slate-400 text-xs font-semibold mt-1">Available 9 AM to 7 PM</p>
                </div>
                <div className="border border-slate-100 p-5 rounded-xl shadow-sm">
                  <h4 className="font-bold text-secondary mb-1">Email Inquiry</h4>
                  <p className="text-teal-700 font-extrabold text-base">
                    <a href="mailto:info@primelands.com">info@primelands.com</a>
                  </p>
                  <p className="text-slate-400 text-xs font-semibold mt-1">Replies within 2 hours</p>
                </div>
              </div>

              {/* Mock Google Map Container */}
              <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-md h-60 w-full relative">
                {/* Embed Map Iframe */}
                <iframe
                  title="Prime Lands & Homes Office Map Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m4!1s0x390feb2e92ec4eb3:0x1b1c3e3a4e9b9cf9!2sZirakpur%2C%20Punjab%20140603!3m2!1m1s30.6425!2m1s76.8262!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  className="absolute inset-0 border-0"
                  allowFullScreen={false}
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Form Column */}
            <div>
              <HomeContactForm />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
