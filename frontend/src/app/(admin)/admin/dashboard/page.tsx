'use strict';
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building2, MessageSquare, CheckCircle, Clock, Eye, AlertCircle, Loader2, Landmark } from 'lucide-react';
import { API_BASE_URL } from '../../../../config/api';
import { formatDate } from '../../../../utils/format';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE_URL}/admin/dashboard-stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Failed to load stats. Please log in again.');
      }

      const data = await res.json();
      setStats(data);
    } catch (err: any) {
      setError(err.message || 'Error occurred while loading statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex flex-col justify-center items-center space-y-3">
        <Loader2 className="h-10 w-10 text-teal-600 animate-spin" />
        <p className="text-slate-500 font-bold text-sm">Loading dashboard statistics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 text-rose-800 p-6 rounded-2xl flex items-start space-x-3 max-w-2xl mx-auto mt-10">
        <AlertCircle className="h-6 w-6 text-rose-600 shrink-0" />
        <div>
          <h3 className="font-extrabold text-lg">Error Loading Dashboard</h3>
          <p className="text-sm mt-1">{error}</p>
          <button
            onClick={fetchStats}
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
      <div>
        <h1 className="text-3xl font-extrabold text-secondary">Dashboard Overview</h1>
        <p className="text-slate-500 text-sm mt-1">
          Monitor your property catalog status and client lead funnel.
        </p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        
        {/* Total Properties */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Listings</span>
            <h3 className="text-3xl font-black text-secondary">{stats.totalProperties}</h3>
          </div>
          <div className="bg-slate-100 text-secondary p-3.5 rounded-xl">
            <Building2 className="h-6 w-6" />
          </div>
        </div>

        {/* Available Properties */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Available</span>
            <h3 className="text-3xl font-black text-teal-600">{stats.availableProperties}</h3>
          </div>
          <div className="bg-teal-50 text-teal-600 p-3.5 rounded-xl">
            <Landmark className="h-6 w-6" />
          </div>
        </div>

        {/* Sold Properties */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Sold</span>
            <h3 className="text-3xl font-black text-rose-600">{stats.soldProperties}</h3>
          </div>
          <div className="bg-rose-50 text-rose-600 p-3.5 rounded-xl">
            <CheckCircle className="h-6 w-6" />
          </div>
        </div>

        {/* Total Leads */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Leads</span>
            <h3 className="text-3xl font-black text-secondary">{stats.totalLeads}</h3>
          </div>
          <div className="bg-slate-100 text-secondary p-3.5 rounded-xl">
            <MessageSquare className="h-6 w-6" />
          </div>
        </div>

        {/* New Leads */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">New Leads</span>
            <h3 className="text-3xl font-black text-blue-600">{stats.newLeads}</h3>
          </div>
          <div className="bg-blue-50 text-blue-600 p-3.5 rounded-xl">
            <Clock className="h-6 w-6 animate-pulse" />
          </div>
        </div>

      </div>

      {/* Main Grid: Leads table & quick directions */}
      <div className="grid grid-cols-1 gap-8">
        
        {/* Recent Inquiries List */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden space-y-4 p-6">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h3 className="text-xl font-extrabold text-secondary">Recent Customer Inquiries</h3>
            <Link
              href="/admin/leads"
              className="text-primary hover:text-primary-hover font-bold text-xs flex items-center space-x-1"
            >
              <span>Manage All Leads</span>
              <Eye className="h-4 w-4" />
            </Link>
          </div>

          {stats.recentInquiries && stats.recentInquiries.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm font-semibold">
              No inquiries received yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase font-extrabold tracking-wider">
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Phone/Email</th>
                    <th className="py-3 px-4">Property Interested</th>
                    <th className="py-3 px-4">Message</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {stats.recentInquiries.map((lead: any) => (
                    <tr key={lead._id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4 text-slate-500 whitespace-nowrap">
                        {formatDate(lead.createdAt)}
                      </td>
                      <td className="py-4 px-4 font-bold text-secondary">
                        {lead.name}
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-600 whitespace-nowrap">
                        <div className="text-xs">{lead.phone}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{lead.email}</div>
                      </td>
                      <td className="py-4 px-4 text-slate-500">
                        {lead.propertyId ? (
                          <Link
                            href={`/property/${lead.propertyId.slug}`}
                            target="_blank"
                            className="text-teal-600 hover:underline font-bold text-xs"
                          >
                            {lead.propertyId.title}
                          </Link>
                        ) : (
                          <span className="text-slate-400 font-medium text-xs">General Contact</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-slate-500 max-w-xs truncate" title={lead.message}>
                        {lead.message || <span className="text-slate-300 italic">No message</span>}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                          lead.status === 'new' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          lead.status === 'contacted' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          lead.status === 'followup' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                          'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
