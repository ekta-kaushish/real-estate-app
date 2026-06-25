'use strict';
'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Loader2, Plus, Edit, Trash2, CheckCircle, X, Upload, FileText, AlertCircle, Sparkles, MapPin, Building, Landmark, Trash } from 'lucide-react';
import { API_BASE_URL } from '../../../../config/api';
import { formatPrice, formatArea } from '../../../../utils/format';

interface Property {
  _id: string;
  title: string;
  slug: string;
  type: string;
  price: number;
  location: string;
  address?: string;
  description?: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  images: string[];
  videos: string[];
  latitude: number;
  longitude: number;
  status: string;
  isFeatured: boolean;
}

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [editPropertyId, setEditPropertyId] = useState<string | null>(null);

  // Form Fields State
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState('house');
  const [formPrice, setFormPrice] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formArea, setFormArea] = useState('');
  const [formBedrooms, setFormBedrooms] = useState('0');
  const [formBathrooms, setFormBathrooms] = useState('0');
  const [formLatitude, setFormLatitude] = useState('30.7333'); // defaults to Chandigarh center
  const [formLongitude, setFormLongitude] = useState('76.7794');
  const [formStatus, setFormStatus] = useState('available');
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  
  // Amenities list state
  const [formAmenities, setFormAmenities] = useState<string[]>([]);
  const availableAmenities = ['Modular Kitchen', 'Car Parking', 'Gated Community', 'Power Backup', 'Park Facing', 'CCTV Security', 'Lift Access', 'Tubewell Water', 'Road Frontage', 'Fencing'];

  // Media upload state
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedVideos, setUploadedVideos] = useState<string[]>([]);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Drag & drop dropzone highlight state
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/properties?limit=100`);
      if (!res.ok) throw new Error('Failed to load properties');
      const data = await res.json();
      setProperties(data.items || []);
    } catch (err: any) {
      setError(err.message || 'Error occurred while loading property list.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this property listing permanently?')) return;

    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/properties/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('Delete request failed.');

      // Update state list
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err: any) {
      alert(err.message || 'Error deleting property');
    }
  };

  const handleToggleSold = async (property: Property) => {
    const nextStatus = property.status === 'available' ? 'sold' : 'available';
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/properties/${property._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) throw new Error('Failed to toggle status');

      setProperties((prev) =>
        prev.map((p) => (p._id === property._id ? { ...p, status: nextStatus } : p)),
      );
    } catch (e: any) {
      alert(e.message || 'Error updating status');
    }
  };

  const handleToggleFeatured = async (property: Property) => {
    const nextFeatured = !property.isFeatured;
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/properties/${property._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isFeatured: nextFeatured }),
      });

      if (!res.ok) throw new Error('Failed to toggle featured status');

      setProperties((prev) =>
        prev.map((p) => (p._id === property._id ? { ...p, isFeatured: nextFeatured } : p)),
      );
    } catch (e: any) {
      alert(e.message || 'Error updating status');
    }
  };

  const handleAmenityCheck = (amenity: string) => {
    setFormAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity],
    );
  };

  // Open modal for Create Property
  const openCreateModal = () => {
    setEditPropertyId(null);
    setFormTitle('');
    setFormType('house');
    setFormPrice('');
    setFormLocation('');
    setFormAddress('');
    setFormDescription('');
    setFormArea('');
    setFormBedrooms('0');
    setFormBathrooms('0');
    setFormLatitude('30.7333');
    setFormLongitude('76.7794');
    setFormStatus('available');
    setFormIsFeatured(false);
    setFormAmenities([]);
    setUploadedImages([]);
    setUploadedVideos([]);
    setModalOpen(true);
  };

  // Open modal for Edit Property
  const openEditModal = (property: Property) => {
    setEditPropertyId(property._id);
    setFormTitle(property.title);
    setFormType(property.type);
    setFormPrice(property.price.toString());
    setFormLocation(property.location);
    setFormAddress(property.address || '');
    setFormDescription(property.description || '');
    setFormArea(property.area.toString());
    setFormBedrooms(property.bedrooms.toString());
    setFormBathrooms(property.bathrooms.toString());
    setFormLatitude(property.latitude.toString());
    setFormLongitude(property.longitude.toString());
    setFormStatus(property.status);
    setFormIsFeatured(property.isFeatured);
    setFormAmenities(property.amenities || []);
    setUploadedImages(property.images || []);
    setUploadedVideos(property.videos || []);
    setModalOpen(true);
  };

  // Media Drag & Drop Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await uploadMediaFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await uploadMediaFiles(Array.from(e.target.files));
    }
  };

  const uploadMediaFiles = async (files: File[]) => {
    setUploadingMedia(true);
    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });

      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/upload/media`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error('Media upload failed');

      const data = await res.json();
      
      // Separate uploaded files into images and videos by checking file extensions
      const newImages: string[] = [];
      const newVideos: string[] = [];

      data.urls.forEach((url: string) => {
        const isVideo = url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.mov') || url.includes('/video/');
        if (isVideo) {
          newVideos.push(url);
        } else {
          newImages.push(url);
        }
      });

      setUploadedImages((prev) => [...prev, ...newImages]);
      setUploadedVideos((prev) => [...prev, ...newVideos]);
    } catch (e: any) {
      alert(e.message || 'Media upload failed');
    } finally {
      setUploadingMedia(false);
    }
  };

  const removeUploadedImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const removeUploadedVideo = (index: number) => {
    setUploadedVideos((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Form Submit (Create / Edit)
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formTitle || !formPrice || !formLocation || !formArea) {
      alert('Please fill out all required fields (Title, Price, Location, Area size)');
      return;
    }

    const payload = {
      title: formTitle,
      type: formType,
      price: Number(formPrice),
      location: formLocation,
      address: formAddress,
      description: formDescription,
      area: Number(formArea),
      bedrooms: Number(formBedrooms),
      bathrooms: Number(formBathrooms),
      latitude: Number(formLatitude),
      longitude: Number(formLongitude),
      status: formStatus,
      isFeatured: formIsFeatured,
      amenities: formAmenities,
      images: uploadedImages,
      videos: uploadedVideos,
    };

    try {
      const token = localStorage.getItem('admin_token');
      const url = editPropertyId
        ? `${API_BASE_URL}/properties/${editPropertyId}`
        : `${API_BASE_URL}/properties`;
      
      const method = editPropertyId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.message || 'Operation failed');
      }

      const savedProperty = await res.json();

      // Refresh state
      if (editPropertyId) {
        setProperties((prev) => prev.map((p) => (p._id === editPropertyId ? savedProperty : p)));
      } else {
        setProperties((prev) => [savedProperty, ...prev]);
      }

      setModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Save failed');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-secondary">Manage Properties</h1>
          <p className="text-slate-500 text-sm mt-1">
            Create, edit, and update properties listings. Highlight key units as featured.
          </p>
        </div>
        
        <button
          onClick={openCreateModal}
          className="bg-primary hover:bg-primary-hover text-white font-bold text-sm px-5 py-3 rounded-xl flex items-center space-x-1.5 shadow-md hover:shadow-lg transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-5 w-5" />
          <span>Add Property</span>
        </button>
      </div>

      {error && (
        <div className="bg-rose-50 text-rose-800 p-4 rounded-xl border border-rose-200 flex items-start space-x-3 max-w-2xl mx-auto">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Listing Grid */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-6">
        {loading ? (
          <div className="py-20 flex justify-center items-center">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-semibold">
            No properties found in database. Click &ldquo;Add Property&rdquo; to create one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase font-extrabold tracking-wider">
                  <th className="py-3 px-4">Info</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {properties.map((property) => (
                  <tr key={property._id} className="hover:bg-slate-50 transition-colors">
                    {/* Title */}
                    <td className="py-4 px-4 font-bold text-secondary max-w-xs">
                      <div className="line-clamp-1">{property.title}</div>
                      <div className="text-[10px] text-slate-400 font-semibold tracking-wider mt-0.5 uppercase">
                        Area: {formatArea(property.area)} &bull; {property.bedrooms} BHK
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 text-teal-600 font-extrabold whitespace-nowrap">
                      {formatPrice(property.price)}
                    </td>

                    {/* Location */}
                    <td className="py-4 px-4 text-slate-500 font-semibold whitespace-nowrap">
                      {property.location}
                    </td>

                    {/* Type */}
                    <td className="py-4 px-4 font-bold text-slate-600 capitalize">
                      {property.type}
                    </td>

                    {/* Status sold toggle */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleSold(property)}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border cursor-pointer ${
                          property.status === 'available'
                            ? 'bg-teal-50 text-teal-700 border-teal-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                        title="Click to toggle status"
                      >
                        {property.status === 'available' ? 'Available' : 'Sold'}
                      </button>
                    </td>

                    {/* Featured toggle */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleFeatured(property)}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border cursor-pointer ${
                          property.isFeatured
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-slate-50 text-slate-400 border-slate-200'
                        }`}
                        title="Click to toggle featured spotlight"
                      >
                        {property.isFeatured ? '★ Featured' : '☆ Standard'}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => openEditModal(property)}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                          title="Edit Listing"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(property._id)}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors cursor-pointer"
                          title="Delete Listing"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Dynamic CRUD Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 shrink-0">
              <h3 className="text-xl font-extrabold text-secondary flex items-center space-x-1.5">
                <Sparkles className="h-5 w-5 text-primary" />
                <span>{editPropertyId ? 'Edit Property Listing' : 'Add New Property Listing'}</span>
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-secondary cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Body (Scrollable form) */}
            <form onSubmit={handleSubmitForm} className="flex-grow p-6 overflow-y-auto space-y-6">
              
              {/* Row 1: Title and Type */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Property Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g., 3 BHK Independent Duplex House"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Property Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold text-slate-700"
                  >
                    <option value="plot">Plot / Land Plot</option>
                    <option value="house">House / Villa</option>
                    <option value="commercial">Commercial Property</option>
                    <option value="land">Agricultural Land</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Price, Location, Area */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Price (INR ₹) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="e.g., 7500000"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Area (Sq. Ft.) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={formArea}
                    onChange={(e) => setFormArea(e.target.value)}
                    placeholder="e.g., 1800"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Location / Area name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="e.g., Sunny Enclave, Kharar"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
              </div>

              {/* Row 3: Address and Description */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Full Address
                  </label>
                  <input
                    type="text"
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    placeholder="e.g., Plot 45, Sector 125, Kharar, Punjab"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Listing Description
                  </label>
                  <textarea
                    rows={4}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Detailed description of the property features, build, neighborhood..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm leading-relaxed"
                  ></textarea>
                </div>
              </div>

              {/* Row 4: Beds, Baths, Coordinates */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Bedrooms (BHK)
                  </label>
                  <input
                    type="number"
                    value={formBedrooms}
                    onChange={(e) => setFormBedrooms(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    value={formBathrooms}
                    onChange={(e) => setFormBathrooms(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Latitude (Map Location)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formLatitude}
                    onChange={(e) => setFormLatitude(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">
                    Longitude (Map Location)
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={formLongitude}
                    onChange={(e) => setFormLongitude(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm"
                  />
                </div>
              </div>

              {/* Row 5: Status, Featured toggles */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-wrap gap-6 items-center">
                <div className="flex items-center space-x-3">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Sale Status:</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={formIsFeatured}
                    onChange={(e) => setFormIsFeatured(e.target.checked)}
                    className="w-4 h-4 text-primary bg-white border-slate-200 rounded focus:ring-primary cursor-pointer"
                  />
                  <label htmlFor="isFeatured" className="text-xs font-bold text-secondary uppercase tracking-wider cursor-pointer">
                    Promote to Featured Listing
                  </label>
                </div>
              </div>

              {/* Row 6: Amenities Checklist */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-secondary uppercase tracking-wider">
                  Amenities &amp; Features checklist
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {availableAmenities.map((amenity) => (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => handleAmenityCheck(amenity)}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold text-left transition-all flex items-center justify-between cursor-pointer ${
                        formAmenities.includes(amenity)
                          ? 'bg-teal-50 border-primary text-primary'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{amenity}</span>
                      {formAmenities.includes(amenity) && <span className="text-primary font-bold">✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 7: Media drag & drop uploader */}
              <div className="space-y-4">
                <label className="block text-xs font-bold text-secondary uppercase tracking-wider">
                  Property Photos &amp; Video Walkthroughs
                </label>

                {/* Drag and Drop Box */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col justify-center items-center space-y-2 ${
                    dragActive
                      ? 'border-primary bg-teal-50/50'
                      : 'border-slate-300 hover:border-primary bg-slate-50'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  {uploadingMedia ? (
                    <>
                      <Loader2 className="h-10 w-10 text-primary animate-spin" />
                      <span className="text-sm font-bold text-slate-700">Uploading media attachments to server...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-10 w-10 text-slate-400" />
                      <span className="text-sm font-bold text-slate-700">
                        Drag and drop photos/videos here, or click to upload
                      </span>
                      <span className="text-xs text-slate-400">
                        Supports JPEG, PNG, MP4. Multi-file uploads allowed.
                      </span>
                    </>
                  )}
                </div>

                {/* Media Previews */}
                {(uploadedImages.length > 0 || uploadedVideos.length > 0) && (
                  <div className="space-y-4 pt-2">
                    {/* Images Previews */}
                    {uploadedImages.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Uploaded Images ({uploadedImages.length})</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                          {uploadedImages.map((imgUrl, idx) => (
                            <div key={idx} className="relative h-20 rounded-lg overflow-hidden border border-slate-200 group">
                              <img src={imgUrl} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => removeUploadedImage(idx)}
                                className="absolute top-1 right-1 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-full shadow cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Videos Previews */}
                    {uploadedVideos.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Uploaded Videos ({uploadedVideos.length})</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {uploadedVideos.map((vidUrl, idx) => (
                            <div key={idx} className="relative bg-slate-900 rounded-lg border border-slate-200 p-2 flex items-center justify-between group">
                              <div className="flex items-center space-x-1.5 overflow-hidden">
                                <FileText className="h-4 w-4 text-primary shrink-0" />
                                <span className="text-xs text-white truncate max-w-[120px]">Video_{idx + 1}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeUploadedVideo(idx)}
                                className="text-rose-400 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </form>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 shrink-0 flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmitForm}
                className="bg-primary hover:bg-primary-hover text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Save Property
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// Dummy helper state for amenities placeholder trigger bypass
const propertyObjPlaceholder = { _id: '', title: '', slug: '', type: '', price: 0, location: '', area: 0, bedrooms: 0, bathrooms: 0, images: [], status: '', isFeatured: false };
