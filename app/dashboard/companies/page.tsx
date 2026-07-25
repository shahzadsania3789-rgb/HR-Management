"use client"

import Link from 'next/link'
import { apiFetch } from "@/lib/api";
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Plus, 
  Pencil, 
  Trash2, 

  Building2, 
  AlertCircle, 
  Loader2, 
  ChevronRight,
  CheckCircle2,
  Globe,
  MapPin
} from 'lucide-react';

interface Company {
  id: string | number;
  name: string;
  code?: string;
  email?: string;
  phone?: string;
  country?: string;
  city?: string;
  address?: string;
  status?: string;
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [deleteId, setDeleteId] = useState<string | number | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '';
      const response = await apiFetch('/api/companies', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch companies from server.');
      }

      const data = await response.json();
      const companyList = Array.isArray(data) ? data : (data.companies || []);
      setCompanies(companyList);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred while loading companies.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    setError(null);

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') || '' : '';
      const response = await apiFetch(`/api/companies/${deleteId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete company record.');
      }

      setCompanies(prev => prev.filter(c => c.id !== deleteId));
      setSuccessMessage('Company deleted successfully.');
      setDeleteId(null);

      setTimeout(() => {
        setSuccessMessage(null);
      }, 3500);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error deleting company.');
      }
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredCompanies = companies.filter(comp => {
    const nameMatch = comp.name?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const codeMatch = comp.code?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const countryMatch = comp.country?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    return nameMatch || codeMatch || countryMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-6 font-sans text-gray-900">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-1">
            <Link href="/dashboard/companies" className="hover:text-[#00a3cc]">Dashboard</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-900 font-medium">src/app/dashboard/companies/page.tsx</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Companies Management</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link 
            href="/dashboard/companies/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#00a3cc] hover:bg-[#008fb3] text-white text-xs sm:text-sm font-bold rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Company
          </Link>
        </div>
      </div>

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs sm:text-sm font-medium animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-800 text-xs sm:text-sm font-medium animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
        <div className="flex-1">
          <input 
            type="text"
            placeholder="Search by company name, code, or country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
          />
        </div>
      </div>

      {/* Companies List Table / Grid */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-500 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#00a3cc]" />
            <p className="text-xs sm:text-sm font-medium">Fetching companies via <code className="bg-gray-100 px-1 py-0.5 rounded">GET /api/companies</code>...</p>
          </div>
        ) : filteredCompanies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400 gap-3">
            <Building2 className="w-12 h-12 stroke-1 text-gray-300" />
            <div className="text-center">
              <p className="text-sm font-bold text-gray-700">No companies found</p>
              <p className="text-xs text-gray-500 mt-0.5">Get started by creating your first enterprise company profile.</p>
            </div>
            <a 
              href="/dashboard/companies/create"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-[#00a3cc] text-white text-xs font-semibold rounded-xl"
            >
              <Plus className="w-3.5 h-3.5" /> Add Company
            </a>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/75 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6">Company Name</th>
                  <th className="py-3.5 px-6">Code</th>
                  <th className="py-3.5 px-6">Email / Phone</th>
                  <th className="py-3.5 px-6">Location</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                {filteredCompanies.map((comp) => (
                  <tr key={comp.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-gray-900 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-cyan-50 text-[#00a3cc] flex items-center justify-center font-bold">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div>{comp.name}</div>
                        <div className="text-xs text-gray-400 font-normal">{comp.address || 'Headquarters'}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-600 font-mono text-xs">{comp.code || `#CMP-${comp.id}`}</td>
                    <td className="py-4 px-4">
                      <div className="text-gray-900">{comp.email || 'N/A'}</div>
                      <div className="text-xs text-gray-400">{comp.phone || 'No phone'}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{comp.city || 'City'}, {comp.country || 'Country'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                        {comp.status || 'Active'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={`/dashboard/companies/${comp.id}/edit`}
                          className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors"
                          title="Edit Company"
                        >
                          <Pencil className="w-4 h-4" />
                        </a>
                        <button 
                          onClick={() => setDeleteId(comp.id)}
                          className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-colors"
                          title="Delete Company"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Delete Confirmation Modal */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 animate-scaleUp">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-bold text-gray-900">Delete Company Record</h3>
              <p className="text-xs sm:text-sm text-gray-500">
                Are you sure you want to delete this company? This will trigger <code className="bg-gray-100 px-1 py-0.5 rounded font-mono text-xs">DELETE /api/companies/{deleteId}</code>.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteId(null)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs sm:text-sm font-semibold text-white shadow-sm flex items-center justify-center gap-2 transition-all"
              >
                {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}