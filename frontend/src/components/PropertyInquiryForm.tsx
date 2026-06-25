'use strict';
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '../config/api';

const inquirySchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters long' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  phone: z
    .string()
    .min(10, { message: 'Phone number must be at least 10 digits' })
    .regex(/^[0-9+\s-]{10,15}$/, { message: 'Please enter a valid phone number' }),
  message: z.string().min(5, { message: 'Message must be at least 5 characters long' }),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

interface PropertyInquiryFormProps {
  propertyId: string;
  propertyTitle: string;
}

export default function PropertyInquiryForm({ propertyId, propertyTitle }: PropertyInquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      message: `I am interested in "${propertyTitle}". Please contact me with more information.`,
    },
  });

  const onSubmit = async (data: InquiryFormValues) => {
    setIsSubmitting(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    const payload = {
      ...data,
      propertyId,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('Failed to send inquiry. Please try again later.');
      }

      setSuccessMsg('Your inquiry has been sent successfully! We will contact you shortly.');
      reset({
        name: '',
        email: '',
        phone: '',
        message: `I am interested in "${propertyTitle}". Please contact me with more information.`,
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
      <div>
        <h3 className="text-xl font-bold">Contact Dealer</h3>
        <p className="text-slate-400 text-xs mt-1">
          Inquire directly about this property listing.
        </p>
      </div>

      {successMsg && (
        <div className="bg-emerald-500/20 text-emerald-300 p-4 rounded-xl border border-emerald-500/30 text-sm flex items-start space-x-2.5">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <span className="font-semibold leading-relaxed">{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-rose-500/20 text-rose-300 p-4 rounded-xl border border-rose-500/30 text-sm flex items-start space-x-2.5">
          <AlertTriangle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
          <span className="font-semibold leading-relaxed">{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="inquiry-name" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Your Name
          </label>
          <input
            id="inquiry-name"
            type="text"
            placeholder="Aman Sharma"
            {...register('name')}
            className={`w-full px-4 py-2.5 text-sm bg-slate-800 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
              errors.name ? 'border-rose-500' : 'border-slate-700 focus:border-primary'
            }`}
          />
          {errors.name && <p className="text-rose-400 text-xs mt-1 font-semibold">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="inquiry-phone" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            placeholder="+91 99999 99999"
            {...register('phone')}
            className={`w-full px-4 py-2.5 text-sm bg-slate-800 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
              errors.phone ? 'border-rose-500' : 'border-slate-700 focus:border-primary'
            }`}
          />
          {errors.phone && <p className="text-rose-400 text-xs mt-1 font-semibold">{errors.phone.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="inquiry-email" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Email Address
          </label>
          <input
            id="inquiry-email"
            type="email"
            placeholder="aman@example.com"
            {...register('email')}
            className={`w-full px-4 py-2.5 text-sm bg-slate-800 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
              errors.email ? 'border-rose-500' : 'border-slate-700 focus:border-primary'
            }`}
          />
          {errors.email && <p className="text-rose-400 text-xs mt-1 font-semibold">{errors.email.message}</p>}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="inquiry-message" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Message
          </label>
          <textarea
            id="inquiry-message"
            rows={3}
            {...register('message')}
            className={`w-full px-4 py-2.5 text-sm bg-slate-800 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 ${
              errors.message ? 'border-rose-500' : 'border-slate-700 focus:border-primary'
            }`}
          ></textarea>
          {errors.message && <p className="text-rose-400 text-xs mt-1 font-semibold">{errors.message.message}</p>}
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
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Mail className="h-4 w-4" />
              <span>Send Inquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
