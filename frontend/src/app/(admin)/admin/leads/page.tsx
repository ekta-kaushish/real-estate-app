'use strict';
'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, AlertCircle, Phone, Mail, FileText, CheckCircle, Search, HelpCircle } from 'lucide-react';
import { API_BASE_URL } from '../../../../config/api';
import { formatDate } from '../../../../utils/format';

interface Lead {
  _id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
  propertyId: {
    title: string;
    slug: string;
    price: number;
  } | null;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters State
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    filterLeadsList();
  }, [leads, statusFilter, searchQuery]);

  const fetchLeads = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/leads`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Failed to load leads list');
      }

      const data = await res.json();
      setLeads(data);
    } catch (err: any) {
      setError(err.message || 'Error occurred while loading leads.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/leads/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error('Failed to update status');
      }

      // Update local state
      setLeads((prevLeads) =>
        prevLeads.map((l) => (l._id === id ? { ...l, status: newStatus } : l)),
      );
    } catch (e: any) {
      alert(e.message || 'Error updating status');
    }
  };

  const filterLeadsList = () => {
    let result = [...leads];

    if (statusFilter) {
      result = result.filter((l) => l.status === statusFilter);
    }

    if (searchQuery) {
      const regex = new RegExp(searchQuery, 'i');
      result = result.filter(
        (l) =>
          regex.test(l.name) ||
          regex.test(l.phone) ||
          regex.test(l.email) ||
          (l.propertyId && regex.test(l.propertyId.title)),
      );
    }

    setFilteredLeads(result);
  };

  if (loading) {
    return (
      <div className="h-96 flex flex-col justify-center items-center space-y-3">
        <Loader2 className="h-10 w-10 text-teal-600 animate-spin" />
        <p className="text-slate-500 font-bold text-sm">Loading client leads...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 text-rose-800 p-6 rounded-2xl flex items-start space-x-3 max-w-2xl mx-auto mt-10">
        <AlertCircle className="h-6 w-6 text-rose-600 shrink-0" />
        <div>
          <h3 className="font-extrabold text-lg">Error Loading Leads</h3>
          <p className="text-sm mt-1">{error}</p>
          <button
            onClick={fetchLeads}
            className="mt-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Retry Fetch
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-secondary">Leads &amp; Inquiries</h1>
          <p className="text-slate-500 text-sm mt-1">
            Review and update status on client calls and website inquiries.
          </p>
        </div>
        <button
          onClick={fetchLeads}
          className="bg-white border border-slate-200 text-slate-700 font-bold text-sm px-4 py-2 rounded-xl shadow-sm hover:bg-slate-50 cursor-pointer"
        >
          Refresh Data
        </button>
      </div>

      {/* Filter Row */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer, phone, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        {/* Filter status */}
        <div className="flex items-center space-x-3">
          <label className="text-xs font-bold text-secondary uppercase tracking-wider whitespace-nowrap">Filter Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 focus:outline-none focus:border-primary cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="new">New Inquiries</option>
            <option value="contacted">Contacted</option>
            <option value="followup">Follow Up</option>
            <option value="closed">Closed / Deal Done</option>
          </select>
        </div>
      </div>

      {/* Table Listing */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-6">
        {filteredLeads.length === 0 ? (
          <div className="text-center py-16 text-slate-400 text-sm font-bold flex flex-col items-center justify-center space-y-2">
            <HelpCircle className="h-10 w-10 text-slate-200" />
            <span>No leads found matching your criteria.</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase font-extrabold tracking-wider">
                  <th className="py-3 px-4">Date Recieved</th>
                  <th className="py-3 px-4">Customer Details</th>
                  <th className="py-3 px-4">Property Interested</th>
                  <th className="py-3 px-4">Message Context</th>
                  <th className="py-3 px-4">Status Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-slate-50 transition-colors">
                    {/* Date */}
                    <td className="py-4 px-4 text-slate-500 whitespace-nowrap">
                      {formatDate(lead.createdAt)}
                    </td>

                    {/* Customer details */}
                    <td className="py-4 px-4 space-y-1">
                      <div className="font-extrabold text-secondary">{lead.name}</div>
                      <div className="flex items-center space-x-1.5 text-xs text-slate-600">
                        <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                        <a href={`tel:${lead.phone}`} className="hover:underline">{lead.phone}</a>
                      </div>
                      <div className="flex items-center space-x-1.5 text-xs text-slate-500">
                        <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                        <a href={`mailto:${lead.email}`} className="hover:underline">{lead.email}</a>
                      </div>
                    </td>

                    {/* Property */}
                    <td className="py-4 px-4">
                      {lead.propertyId ? (
                        <div className="space-y-0.5">
                          <a
                            href={`/property/${lead.propertyId.slug}`}
                            target="_blank"
                            className="text-teal-600 hover:underline font-extrabold text-xs block max-w-xs truncate"
                          >
                            {lead.propertyId.title}
                          </a>
                        </div>
                      ) : (
                        <span className="text-slate-400 font-semibold text-xs bg-slate-50 border border-slate-100 px-2 py-0.5 rounded">
                          General Site Contact
                        </span>
                      )}
                    </td>

                    {/* Message */}
                    <td className="py-4 px-4 max-w-sm text-slate-500 leading-relaxed text-xs">
                      <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex items-start space-x-1.5 shadow-inner">
                        <FileText className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        <span className="italic">&ldquo;{lead.message || 'No description'}&rdquo;</span>
                      </div>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="relative">
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border cursor-pointer ${
                            lead.status === 'new' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            lead.status === 'contacted' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            lead.status === 'followup' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                            'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          <option value="new">New Inquiry</option>
                          <option value="contacted">Contacted</option>
                          <option value="followup">Follow Up</option>
                          <option value="closed">Closed / Handled</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
