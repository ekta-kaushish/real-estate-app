import React from 'react';

interface PropertyMapProps {
  latitude?: number;
  longitude?: number;
  title: string;
}

export default function PropertyMap({ latitude, longitude, title }: PropertyMapProps) {
  // Fallback to Zirakpur center coordinates if invalid
  const lat = latitude && latitude !== 0 ? latitude : 30.6425;
  const lng = longitude && longitude !== 0 ? longitude : 76.8262;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=15&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
      <h3 className="text-xl font-bold text-secondary">Location Map</h3>
      
      <div className="rounded-xl overflow-hidden border border-slate-200 h-80 relative shadow-inner">
        <iframe
          title={`Map location for ${title}`}
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          className="absolute inset-0 border-0"
          allowFullScreen={false}
          loading="lazy"
        ></iframe>
      </div>
      <div className="text-xs text-slate-400 font-semibold flex items-center space-x-1.5 justify-end">
        <span>Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}</span>
      </div>
    </div>
  );
}
