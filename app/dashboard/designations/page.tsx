"use client";

import { apiFetch } from "@/lib/api";
import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  Briefcase, 
  ArrowLeft,
  X
} from 'lucide-react';

interface Company {
  id: string;
  name: string;
}

interface Designation {
  id: string;
  title: string;
  code?: string;
  description?: string;
  companyId: string;
  company?: Company;
  createdAt?: string;
}

type ViewState = 'LIST' | 'CREATE' | 'EDIT';

export default function DesignationsModule() {
  const [view, setView] = useState<ViewState>('LIST');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [designations, setDesignations] = useState<Designation[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState<string>('ALL');

  const [formData, setFormData] = useState({
    title: '',
    code: '',
    description: '',
    companyId: ''
  });

  const getToken = () => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem('token') || localStorage.getItem('accessToken') ||  localStorage.getItem("authToken") ||'';
  };

  const getApiUrl = (endpoint: string) => {
    if (typeof window === 'undefined') return endpoint;
    const customBase = localStorage.getItem('backend_url') || localStorage.getItem('API_BASE_URL');
    if (customBase) {
      return `${customBase.replace(/\/$/, '')}${endpoint}`;
    }
    return endpoint;
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try{
      const token = getToken();
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const desUrl = getApiUrl('/api/designations');
      const compUrl = getApiUrl('/api/companies');

      const [desRes, compRes] = await Promise.all([
        fetch(desUrl, { headers }),
        fetch(compUrl, { headers }).catch(() => null)
      ]);

      if (!desRes.ok) {
        const errBody = await desRes.text().catch(() => '');
        throw new Error(`Failed to fetch designations (Status ${desRes.status}): ${errBody || desRes.statusText}`);
      }

      const desJson = await desRes.json();
      const desList = Array.isArray(desJson) ? desJson : (desJson.data || desJson.designations || desJson.result || []);
      setDesignations(desList);

      if (compRes && compRes.ok) {
        const compJson = await compRes.json().catch(() => []);
        const compList = Array.isArray(compJson) ? compJson : (compJson.data || compJson.companies || compJson.result || []);
        setCompanies(compList);
      } else {
        setCompanies([]);
      }
    } catch (err: any) {
      console.error('Fetch error:', err);
      setError(err.message || 'An error occurred while loading data from backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchSingleDesignation = async (id: string) => {
    setActionLoading(true);
    setError(null);
    try {
      const token = getToken();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await apiFetch(getApiUrl(`/api/designations/${id}`), { headers });
      if (!res.ok) throw new Error('Failed to fetch designation details');
      
      const data = await res.json();
      const item = data.data || data.designation || data;
      
      setFormData({
        title: item.title || '',
        code: item.code || '',
        description: item.description || '',
        companyId: item.companyId || (item.company ? item.company.id : '')
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const token = getToken();
      const url = view === 'EDIT' && selectedId ? getApiUrl(`/api/designations/${selectedId}`) : getApiUrl('/api/designations');
      const method = view === 'EDIT' ? 'PUT' : 'POST';

      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await apiFetch(url, {
        method,
        headers,
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || errData.error || 'Operation failed');
      }

      setSuccess(view === 'EDIT' ? 'Designation updated successfully!' : 'Designation created successfully!');
      setView('LIST');
      fetchData();
      
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this designation?')) return;
    
    setActionLoading(true);
    setError(null);
    try {
      const token = getToken();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(getApiUrl(`/api/designations/${id}`), {
        method: 'DELETE',
        headers
      });

      if (!res.ok) throw new Error('Failed to delete designation');

      setSuccess('Designation deleted successfully!');
      setDesignations(prev => prev.filter(d => d.id !== id));
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const filteredDesignations = designations.filter(item => {
    if (!item || !item.title) return false;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.code && item.code.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCompany = selectedCompanyFilter === 'ALL' || item.companyId === selectedCompanyFilter;
    return matchesSearch && matchesCompany;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-1">
              <Briefcase className="w-4 h-4" />
              <span>HR Management System</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Designations Management
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Configure job titles, organizational levels, and company alignment.
            </p>
          </div>

          {view === 'LIST' && (
            <button
              onClick={() => {
                setFormData({ title: '', code: '', description: '', companyId: companies[0]?.id || '' });
                setView('CREATE');
                setError(null);
              }}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
            >
              <Plus className="w-5 h-5" />
              <span>Add Designation</span>
            </button>
          )}
        </div>

        {/* Global Feedback Banners */}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl shadow-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{error}</span>
            <button onClick={() => setError(null)} className="ml-auto text-red-500 hover:text-red-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-xl shadow-sm">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{success}</span>
          </div>
        )}

        {view === 'LIST' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search designations by title or code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                />
              </div>

              <div>
                <select
                  value={selectedCompanyFilter}
                  onChange={(e) => setSelectedCompanyFilter(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                >
                  <option value="ALL">All Companies</option>
                  {companies.map(comp => (
                    <option key={comp.id} value={comp.id}>{comp.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center justify-center p-16 space-y-4">
                  <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                  <p className="text-sm text-slate-500 font-medium">Loading designations from backend...</p>
                </div>
              ) : filteredDesignations.length === 0 ? (
                <div className="text-center p-16 space-y-3">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800">No Designations Found</h3>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    Get started by adding your first designation or adjust your search filters.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/75 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <th className="py-4 px-6">Title & Code</th>
                        <th className="py-4 px-6">Company</th>
                        <th className="py-4 px-6">Description</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredDesignations.map((item) => {
                        const associatedCompany = companies.find(c => c.id === item.companyId) || item.company;
                        return (
                          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-6">
                              <div className="font-semibold text-slate-900">{item.title}</div>
                              {item.code && (
                                <span className="inline-block mt-0.5 text-xs bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                                  {item.code}
                                </span>
                              )}
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-2 text-slate-700">
                                <Building2 className="w-4 h-4 text-slate-400" />
                                <span>{associatedCompany ? associatedCompany.name : 'Unassigned'}</span>
                              </div>
                            </td>
                            <td className="py-4 px-6 text-slate-500 max-w-xs truncate">
                              {item.description || 'No description provided'}
                            </td>
                            <td className="py-4 px-6 text-right space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedId(item.id);
                                  setView('EDIT');
                                  fetchSingleDesignation(item.id);
                                }}
                                className="p-2 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-lg transition-colors inline-flex items-center justify-center"
                                title="Edit Designation"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="p-2 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-lg transition-colors inline-flex items-center justify-center"
                                title="Delete Designation"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 max-w-2xl mx-auto">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setView('LIST')}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-bold text-slate-900">
                  {view === 'EDIT' ? 'Edit Designation' : 'Add New Designation'}
                </h2>
              </div>
            </div>

            {actionLoading && view === 'EDIT' && !formData.title ? (
              <div className="flex justify-center p-12">
                <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    Designation Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Software Engineer"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    Designation Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. DES-SE-01"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    Company *
                  </label>
                  <select
                    required
                    value={formData.companyId}
                    onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  >
                    <option value="">Select Company...</option>
                    {companies.map(comp => (
                      <option key={comp.id} value={comp.id}>{comp.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Brief description of roles and responsibilities..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setView('LIST')}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl text-sm transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm shadow-md transition-all disabled:opacity-50"
                  >
                    {actionLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{view === 'EDIT' ? 'Save Changes' : 'Create Designation'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}