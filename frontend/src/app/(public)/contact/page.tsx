'use strict';

import React from 'react';
import { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import HomeContactForm from '../../../components/HomeContactForm';
import JsonLd from '../../../components/JsonLd';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Prime Lands & Homes. Contact our property dealer office via phone call, email, or instant WhatsApp. Send inquiry forms for plots and houses.',
};

export default function ContactPage() {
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
    'url': 'http://localhost:3000/contact',
  };

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Schema Injection */}
      <JsonLd schema={localBusinessSchema} />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold text-secondary tracking-tight">Contact Our Office</h1>
        <p className="text-slate-500 font-medium text-base leading-relaxed">
          Whether you want to sell land, buy a ready-to-move-in villa, or invest in pre-launch commercial shops, our expert consultants are here to guide you.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Contact Info card - Left */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-8">
          
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-secondary border-b border-slate-100 pb-3">Dealer Office Details</h3>
            
            <ul className="space-y-4 text-slate-600 text-sm leading-relaxed">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-secondary block mb-1">Office Address</span>
                  <span>SCO 12, VIP Road, Near Royal Plaza, Zirakpur, Punjab - 140603</span>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-secondary block mb-1">Phone Numbers</span>
                  <a href="tel:+919999999999" className="hover:text-primary transition-colors text-slate-800 font-semibold block">
                    +91 99999 99999 (Inquiries)
                  </a>
                  <a href="tel:+918888888888" className="hover:text-primary transition-colors text-slate-800 font-semibold block">
                    +91 88888 88888 (Support)
                  </a>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-secondary block mb-1">Email Inquiries</span>
                  <a href="mailto:info@primelands.com" className="hover:text-primary transition-colors font-semibold block text-slate-800">
                    info@primelands.com
                  </a>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-secondary block mb-1">Working Hours</span>
                  <span>Monday - Saturday: 9:00 AM - 7:00 PM</span>
                  <span className="block text-rose-500 font-semibold text-xs mt-0.5">Sunday Closed</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Socials CTA */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="font-bold text-secondary text-sm">Need Instant Chat?</h4>
              <p className="text-slate-400 text-xs font-semibold">Available on WhatsApp 24/7</p>
            </div>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white p-2.5 rounded-lg flex items-center justify-center space-x-1.5 shadow-md hover:-translate-y-0.5 transition-all text-xs font-bold"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

        </div>

        {/* Contact Form card - Right */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <HomeContactForm />
        </div>
      </div>

      {/* Embed map */}
      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-lg h-96 w-full relative">
        <iframe
          title="Google Map showing Prime Lands & Homes Office location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m4!1s0x390feb2e92ec4eb3:0x1b1c3e3a4e9b9cf9!2sZirakpur%2C%20Punjab%20140603!3m2!1m1s30.6425!2m1s76.8262!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          className="absolute inset-0 border-0"
          allowFullScreen={false}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
