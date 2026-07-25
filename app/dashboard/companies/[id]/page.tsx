'use client';

import Link from 'next/link'
import { apiFetch } from "@/lib/api";
import React, { useState, useEffect } from 'react';
import { Loader2, ChevronRight, ArrowLeft, CheckCircle2, AlertCircle, Save } from 'lucide-react';

export default function EditCompanyPage() {
  const companyId = typeof window !== 'undefined' ? window.location.pathname.split('/')[4] || '1' : '1';

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    status: 'Active'
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCompanyDetails() {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '';
        const response = await apiFetch(`/api/companies/${companyId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to load company details.');
        }

        const data = await response.json();
        if (data) {
          setFormData({
            name: data.name || '',
            code: data.code || '',
            email: data.email || '',
            phone: data.phone || '',
            country: data.country || 'Canada',
            city: data.city || 'Toronto',
            address: data.address || '',
            status: data.status || 'Active'
          });
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Failed to fetch company profile.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCompanyDetails();
  }, [companyId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '';
      const response = await apiFetch(`/api/companies/${companyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to update company record.');
      }

      setSuccess('Company updated successfully! Redirecting...');
      setTimeout(() => {
        window.location.href = '/dashboard/companies';
      }, 1500);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#00a3cc]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-6 font-sans text-gray-900">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-1">
            <Link href="/dashboard/companies" className="hover:text-[#00a3cc]">Companies</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-900 font-medium">src/app/dashboard/companies/[id]/edit/page.tsx</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Edit Company Profile ({companyId})</h1>
        </div>
        <Link 
          href="/dashboard/companies"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs sm:text-sm font-semibold rounded-xl transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Companies
        </Link>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs sm:text-sm font-medium animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-800 text-xs sm:text-sm font-medium animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleUpdate} className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
        <div className="border-l-4 border-[#00a3cc] pl-3">
          <h3 className="text-base font-bold text-gray-900">Edit Enterprise Information</h3>
          <p className="text-xs text-gray-500">Triggers <code className="bg-gray-100 px-1 py-0.5 rounded font-mono">PUT /api/companies/{companyId}</code> with JWT header.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Company Name *
            </label>
            <input 
              type="text" 
              name="name" 
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Company Code
            </label>
            <input 
              type="text" 
              name="code" 
              value={formData.code}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Official Email
            </label>
            <input 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Phone Number
            </label>
            <input 
              type="text" 
              name="phone" 
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Country
            </label>
            <input 
              type="text" 
              name="country" 
              value={formData.country}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              City
            </label>
            <input 
              type="text" 
              name="city" 
              value={formData.city}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Street Address
            </label>
            <input 
              type="text" 
              name="address" 
              value={formData.address}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Status
            </label>
            <select 
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
          <Link
            href="/dashboard/companies" 
            className="px-6 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-all flex items-center"
          >
            Cancel
          </Link>
          <button 
            type="submit" 
            disabled={submitting}
            className="inline-flex items-center gap-2 px-8 py-2.5 rounded-xl bg-[#00a3cc] hover:bg-[#008fb3] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all disabled:opacity-75 cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}