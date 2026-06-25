'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, Building2, PhoneCall, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Properties', href: '/properties', icon: Building2 },
    { name: 'Contact Us', href: '/contact', icon: PhoneCall },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-slate-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-primary p-2 rounded-lg text-white group-hover:scale-105 transition-transform duration-200 shadow-md">
              <Building2 className="h-6 w-6" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-secondary group-hover:text-primary transition-colors duration-200">
              PRIME LANDS <span className="text-primary">&amp; HOMES</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-semibold text-sm transition-colors duration-200 hover:text-primary ${
                  isActive(link.href) ? 'text-primary border-b-2 border-primary pb-1' : 'text-secondary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Admin / Call CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/admin/login"
              className="text-secondary font-semibold text-sm hover:text-primary transition-colors flex items-center space-x-1"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>Admin</span>
            </Link>
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary-hover text-white font-bold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Get In Touch
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 p-2 rounded-md transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl transition-all duration-300 ease-in-out transform origin-top ${
          isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-bold transition-all duration-200 ${
                  isActive(link.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-secondary hover:bg-slate-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          
          <div className="border-t border-slate-100 pt-4 flex flex-col space-y-3 px-4">
            <Link
              href="/admin/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 text-secondary font-bold text-base hover:text-primary py-2 transition-colors"
            >
              <ShieldAlert className="h-5 w-5" />
              <span>Admin Portal</span>
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-primary text-white text-center font-bold px-4 py-3 rounded-lg shadow-md transition-all duration-200 block"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
