'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, Loader2, AlertCircle, Building2 } from 'lucide-react';
import { API_BASE_URL } from '../../../../config/api';

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If already logged in, redirect directly to dashboard
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      router.push('/admin/dashboard');
    }
  }, [router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const body = await res.json();

      if (!res.ok) {
        throw new Error(body.message || 'Invalid administrator credentials');
      }

      // Save credentials in local storage
      localStorage.setItem('admin_token', body.accessToken);
      localStorage.setItem('admin_user', JSON.stringify(body.user));

      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check network settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full relative z-10 space-y-8">
        
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="inline-flex bg-primary/20 text-primary p-3 rounded-2xl border border-primary/30 shadow-md">
            <Building2 className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Dealer Portal</h2>
          <p className="text-slate-400 text-sm font-medium">
            Sign in to manage property listings and leads
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-slate-900 border border-slate-800/80 p-8 rounded-2xl shadow-2xl">
          {error && (
            <div className="bg-rose-500/15 text-rose-400 p-4 rounded-xl border border-rose-500/20 text-sm font-semibold mb-6 flex items-start space-x-2.5">
              <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="admin@realestate.com"
                {...register('register' in errors ? 'email' : 'email')}
                className={`w-full px-4 py-3 bg-slate-950 text-white border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                  errors.email ? 'border-rose-500' : 'border-slate-800'
                }`}
              />
              {errors.email && <p className="text-rose-400 text-xs mt-1 font-semibold">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                Security Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register('password')}
                className={`w-full px-4 py-3 bg-slate-950 text-white border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                  errors.password ? 'border-rose-500' : 'border-slate-800'
                }`}
              />
              {errors.password && <p className="text-rose-400 text-xs mt-1 font-semibold">{errors.password.message}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover disabled:bg-teal-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Checking credentials...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Secure Login</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Demo Account Credentials Guide */}
        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800/60 text-center text-xs text-slate-500 leading-relaxed font-semibold">
          <p>Local Seeded Account:</p>
          <p className="text-slate-300 mt-1">Email: <span className="text-primary">admin@realestate.com</span> &bull; Pass: <span className="text-primary">Admin@123</span></p>
        </div>

      </div>
    </div>
  );
}
