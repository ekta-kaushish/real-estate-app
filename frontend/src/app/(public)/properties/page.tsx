'use strict';

import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { Loader2 } from 'lucide-react';
import PropertiesCatalog from '../../../components/PropertiesCatalog';

export const metadata: Metadata = {
  title: 'Search Properties',
  description: 'Search and filter available plots, villas, houses, commercial buildings, and farm lands. Set budget filters, location, and BHK preferences.',
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 className="h-10 w-10 text-teal-600 animate-spin" />
          <p className="text-slate-500 font-bold text-sm">Loading properties catalog...</p>
        </div>
      }
    >
      <PropertiesCatalog />
    </Suspense>
  );
}
