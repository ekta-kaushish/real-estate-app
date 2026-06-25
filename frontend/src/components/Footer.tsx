import React from 'react';
import Link from 'next/link';
import { Building2, Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* About Company */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary p-2 rounded-lg text-white">
              <Building2 className="h-6 w-6" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white">
              PRIME LANDS <span className="text-primary">&amp; HOMES</span>
            </span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your premier property consultant for residential plots, independent houses, modern villas, commercial shops, and agricultural lands. Serving Mohali, Kharar, Zirakpur, and Chandigarh since 2012.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white border-l-4 border-primary pl-2 uppercase tracking-wider text-sm">
            Property Types
          </h4>
          <ul className="space-y-2 text-slate-400 text-sm font-medium">
            <li>
              <Link href="/properties?type=plot" className="hover:text-primary transition-colors">
                Residential Plots &amp; Sites
              </Link>
            </li>
            <li>
              <Link href="/properties?type=house" className="hover:text-primary transition-colors">
                Houses &amp; Duplex Villas
              </Link>
            </li>
            <li>
              <Link href="/properties?type=commercial" className="hover:text-primary transition-colors">
                Commercial Shops &amp; Offices
              </Link>
            </li>
            <li>
              <Link href="/properties?type=land" className="hover:text-primary transition-colors">
                Agricultural &amp; Farm Lands
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white border-l-4 border-primary pl-2 uppercase tracking-wider text-sm">
            Quick Links
          </h4>
          <ul className="space-y-2 text-slate-400 text-sm font-medium">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/properties" className="hover:text-primary transition-colors">
                All Listings
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-primary transition-colors">
                Dealer Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white border-l-4 border-primary pl-2 uppercase tracking-wider text-sm">
            Dealer Office
          </h4>
          <ul className="space-y-3 text-slate-400 text-sm leading-relaxed font-medium">
            <li className="flex items-start space-x-2">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span>SCO 12, VIP Road, Near Royal Plaza, Zirakpur, Punjab - 140603</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="h-5 w-5 text-primary shrink-0" />
              <a href="tel:+919999999999" className="hover:text-primary transition-colors">
                +91 99999 99999
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="h-5 w-5 text-primary shrink-0" />
              <a href="mailto:info@primelands.com" className="hover:text-primary transition-colors">
                info@primelands.com
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary shrink-0" />
              <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        <p>
          &copy; {new Date().getFullYear()} Prime Lands &amp; Homes. All Rights Reserved. Designed with SEO-friendly architecture.
        </p>
      </div>
    </footer>
  );
}
