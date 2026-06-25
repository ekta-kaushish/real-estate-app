'use strict';
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '../config/api';

const contactSchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters long' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  phone: z
    .string()
    .min(10, { message: 'Phone number must be at least 10 digits' })
    .regex(/^[0-9+\s-]{10,15}$/, { message: 'Please enter a valid phone number' }),
  message: z.string().min(5, { message: 'Message must be at least 5 characters long' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function HomeContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error('Failed to submit form. Please try again.');
      }

      setSuccessMsg('Your inquiry has been submitted successfully! We will get in touch shortly.');
      reset();
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl border border-slate-100 shadow-xl">
      <h3 className="text-2xl font-bold text-secondary mb-2">Send an Inquiry</h3>
      <p className="text-slate-500 text-sm mb-6">
        Have questions about a listing or want to list your property? Fill out the form and our dealer team will call you back.
      </p>

      {successMsg && (
        <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-200 mb-6 flex items-start space-x-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <span className="text-sm font-semibold">{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-rose-50 text-rose-800 p-4 rounded-xl border border-rose-200 mb-6 flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <span className="text-sm font-semibold">{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-secondary mb-1">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            {...register('name')}
            className={`w-full px-4 py-3 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
              errors.name ? 'border-rose-400 focus:border-rose-400' : 'border-slate-200 focus:border-primary'
            }`}
          />
          {errors.name && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.name.message}</p>}
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-secondary mb-1">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+91 99999 99999"
              {...register('phone')}
              className={`w-full px-4 py-3 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.phone ? 'border-rose-400 focus:border-rose-400' : 'border-slate-200 focus:border-primary'
              }`}
            />
            {errors.phone && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.phone.message}</p>}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-secondary mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register('email')}
              className={`w-full px-4 py-3 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.email ? 'border-rose-400 focus:border-rose-400' : 'border-slate-200 focus:border-primary'
              }`}
            />
            {errors.email && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-secondary mb-1">
            Your Message
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="I am interested in buying a plot in Sector 82..."
            {...register('message')}
            className={`w-full px-4 py-3 text-sm bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
              errors.message ? 'border-rose-400 focus:border-rose-400' : 'border-slate-200 focus:border-primary'
            }`}
          ></textarea>
          {errors.message && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.message.message}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-primary-hover disabled:bg-teal-700 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Inqury...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Inquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
