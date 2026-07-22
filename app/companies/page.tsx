'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Building2, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  ArrowLeft, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Inbox,
  X
} from 'lucide-react';

interface Company {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: string;
}

export default function App() {
  // Navigation & View state ('list', 'create', 'edit')
  const [currentView, setCurrentView] = useState<'list' | 'create' | 'edit'>('list');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | number | null>(null);

  // Data states
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
  const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);

  // Form states for Create/Edit
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    address: '',
  });
  const [formLoading, setFormLoading] = useState<boolean>(false);

  // Helper to retrieve Authorization headers
  const getAuthHeaders = (): Record<string, string> => {
    const token = localStorage.getItem('authToken');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  };

  // Fetch Companies List (GET /api/companies)
  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/companies', {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch companies list (Status: ${response.status})`);
      }

      const data = await response.json();
      const list = Array.isArray(data) ? data : (data.companies || []);
      setCompanies(list);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred while fetching companies.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (currentView === 'list') {
      fetchCompanies();
    }
  }, [currentView, fetchCompanies]);

  // Fetch Single Company for Editing (GET /api/companies/:id)
  const fetchCompanyDetails = useCallback(async (id: string | number) => {
    setFormLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/companies/${id}`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch company details (Status: ${response.status})`);
      }

      const data = await response.json();
      const comp = data.company || data;
      setFormData({
        name: comp.name || '',
        email: comp.email || '',
        phone: comp.phone || '',
        website: comp.website || '',
        address: comp.address || '',
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Could not load company details.');
      }
    } finally {
      setFormLoading(false);
    }
  }, []);

  useEffect(() => {
    if (currentView === 'edit' && selectedCompanyId) {
      fetchCompanyDetails(selectedCompanyId);
    } else if (currentView === 'create') {
      setFormData({ name: '', email: '', phone: '', website: '', address: '' });
    }
  }, [currentView, selectedCompanyId, fetchCompanyDetails]);

  // Handle Create Submit (POST /api/companies)
  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Company Name and Email are required.');
      return;
    }

    setFormLoading(true);
    try {
      const response = await fetch('/api/companies', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to create company.');
      }

      setSuccessMessage('Company created successfully!');
      setTimeout(() => {
        setCurrentView('list');
        setSuccessMessage(null);
      }, 1200);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred during company creation.');
      }
    } finally {
      setFormLoading(false);
    }
  };

  // Handle Edit Submit (PUT /api/companies/:id)
  const handleUpdateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Company Name and Email are required.');
      return;
    }

    setFormLoading(true);
    try {
      const response = await fetch(`/api/companies/${selectedCompanyId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to update company.');
      }

      setSuccessMessage('Company updated successfully!');
      setTimeout(() => {
        setCurrentView('list');
        setSuccessMessage(null);
      }, 1200);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred during company update.');
      }
    } finally {
      setFormLoading(false);
    }
  };

  // Handle Delete (DELETE /api/companies/:id)
  const handleDeleteCompany = async () => {
    if (!companyToDelete) return;
    setDeleteLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/companies/${companyToDelete.id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error('Failed to delete company.');
      }

      setCompanies((prev) => prev.filter((c) => c.id !== companyToDelete.id));
      setSuccessMessage('Company deleted successfully.');
      setDeleteModalOpen(false);
      setCompanyToDelete(null);

      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to delete company.');
      }
    } finally {
      setDeleteLoading(false);
    }
  };

  // Filtered companies based on search
  const filteredCompanies = companies.filter((comp) => 
    comp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    comp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    comp.address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header Navigation / Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-xs text-gray-400 mb-1">
              Dashboard <span className="mx-1">&gt;</span> <span className="text-gray-600 font-medium">Companies</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
              <Building2 className="w-8 h-8 text-[#00a3cc]" /> Company Management
            </h1>
          </div>

          {currentView === 'list' && (
            <button
              onClick={() => {
                setCurrentView('create');
                setError(null);
                setSuccessMessage(null);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#00a3cc] hover:bg-[#008fb3] text-white rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-[#00a3cc]/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add New Company
            </button>
          )}
        </div>

        {/* Global Toast / Notification Messages */}
        {successMessage && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs sm:text-sm font-medium animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-800 text-xs sm:text-sm font-medium animate-fadeIn">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ================= VIEW 1: COMPANY LIST ================= */}
        {currentView === 'list' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Search & Filter bar */}
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search companies by name, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800"
                />
              </div>
              <div className="text-xs text-gray-500 font-medium">
                Total Registered: <span className="font-bold text-gray-900">{companies.length}</span>
              </div>
            </div>

            {/* Table or Loading / Empty States */}
            {loading ? (
              <div className="py-24 flex flex-col items-center justify-center gap-3 text-gray-500">
                <Loader2 className="w-8 h-8 text-[#00a3cc] animate-spin" />
                <p className="text-xs font-medium">Loading companies from API...</p>
              </div>
            ) : filteredCompanies.length === 0 ? (
              <div className="py-24 text-center">
                <div className="w-16 h-16 bg-cyan-50 text-[#00a3cc] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Inbox className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">No Companies Found</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
                  {searchTerm ? 'No results matched your search criteria.' : 'Get started by adding your first enterprise company profile.'}
                </p>
                {!searchTerm && (
                  <button
                    onClick={() => setCurrentView('create')}
                    className="px-6 py-2.5 bg-[#00a3cc] text-white rounded-xl text-xs font-semibold hover:bg-[#008fb3] transition-colors"
                  >
                    Add Company Now
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wider border-b border-gray-100">
                      <th className="py-4 px-6 font-semibold">Company Name</th>
                      <th className="py-4 px-6 font-semibold">Email</th>
                      <th className="py-4 px-6 font-semibold">Phone</th>
                      <th className="py-4 px-6 font-semibold">Website</th>
                      <th className="py-4 px-6 font-semibold">Address</th>
                      <th className="py-4 px-6 font-semibold text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                    {filteredCompanies.map((company) => (
                      <tr key={company.id} className="hover:bg-gray-50/80 transition-colors">
                        <td className="py-4 px-6 font-semibold text-gray-900 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-cyan-50 text-[#00a3cc] flex items-center justify-center font-bold text-sm shrink-0">
                            {company.name ? company.name.charAt(0) : 'C'}
                          </div>
                          <span>{company.name}</span>
                        </td>
                        <td className="py-4 px-6 text-gray-500 flex items-center gap-1.5 pt-5">
                          <Mail className="w-3.5 h-3.5 text-gray-400" /> {company.email || 'N/A'}
                        </td>
                        <td className="py-4 px-6 text-gray-500">
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-gray-400" /> {company.phone || 'N/A'}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-[#00a3cc] font-medium">
                          {company.website ? (
                            <a href={company.website.startsWith('http') ? company.website : `https://${company.website}`} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
                              <Globe className="w-3.5 h-3.5" /> {company.website}
                            </a>
                          ) : 'N/A'}
                        </td>
                        <td className="py-4 px-6 text-gray-500 truncate max-w-xs">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" /> {company.address || 'N/A'}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedCompanyId(company.id);
                                setCurrentView('edit');
                              }}
                              title="Edit Company"
                              className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors cursor-pointer"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setCompanyToDelete(company);
                                setDeleteModalOpen(true);
                              }}
                              title="Delete Company"
                              className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors cursor-pointer"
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
        )}

        {/* ================= VIEW 2: ADD COMPANY (src/app/dashboard/companies/create/page.tsx equivalent) ================= */}
        {currentView === 'create' && (
          <div className="max-w-2xl mx-auto bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Add New Company</h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Register a new client or branch office in the system.</p>
              </div>
              <button
                onClick={() => setCurrentView('list')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 px-3.5 py-2 rounded-xl transition-all"
              >
                <ArrowLeft className="w-4 h-4" /> Back to List
              </button>
            </div>

            <form onSubmit={handleCreateCompany} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Corporation"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Corporate Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="contact@acme.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Website URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://acme.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Office Address
                </label>
                <textarea
                  rows={3}
                  placeholder="100 Enterprise Way, Suite 400, San Francisco, CA"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium resize-none"
                />
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentView('list')}
                  className="w-1/2 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-sm transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="w-1/2 py-3.5 bg-[#00a3cc] hover:bg-[#008fb3] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#00a3cc]/20 flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
                >
                  {formLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Create Company</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= VIEW 3: EDIT COMPANY (src/app/dashboard/companies/[id]/edit/page.tsx equivalent) ================= */}
        {currentView === 'edit' && (
          <div className="max-w-2xl mx-auto bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Edit Company Details</h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Update corporate contact info and location data (ID: {selectedCompanyId}).</p>
              </div>
              <button
                onClick={() => setCurrentView('list')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 px-3.5 py-2 rounded-xl transition-all"
              >
                <ArrowLeft className="w-4 h-4" /> Back to List
              </button>
            </div>

            {formLoading && !formData.name ? (
              <div className="py-20 text-center flex flex-col items-center gap-2 text-gray-500">
                <Loader2 className="w-8 h-8 text-[#00a3cc] animate-spin" />
                <p className="text-xs font-medium">Fetching existing company records...</p>
              </div>
            ) : (
              <form onSubmit={handleUpdateCompany} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Corporation"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Corporate Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contact@acme.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                      Website URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://acme.com"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Office Address
                  </label>
                  <textarea
                    rows={3}
                    placeholder="100 Enterprise Way, Suite 400, San Francisco, CA"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium resize-none"
                  />
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setCurrentView('list')}
                    className="w-1/2 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-sm transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-1/2 py-3.5 bg-[#00a3cc] hover:bg-[#008fb3] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#00a3cc]/20 flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
                  >
                    {formLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Updating...</span>
                      </>
                    ) : (
                      <span>Save Changes</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ================= DELETE CONFIRMATION DIALOG ================= */}
        {deleteModalOpen && companyToDelete && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-100 animate-scaleUp">
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Delete Company?</h3>
              <p className="text-xs sm:text-sm text-gray-500 text-center mb-6">
                Are you sure you want to delete <span className="font-bold text-gray-800">"{companyToDelete.name}"</span>? This action cannot be undone and will remove associated branch access.
              </p>
              
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteModalOpen(false);
                    setCompanyToDelete(null);
                  }}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs sm:text-sm transition-all"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleteLoading}
                  onClick={handleDeleteCompany}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
                >
                  {deleteLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <span>Confirm Delete</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}