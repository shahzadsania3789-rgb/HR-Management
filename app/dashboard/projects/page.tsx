"use client"

import React, { useState, useEffect } from 'react';
import { 
  FolderKanban, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  Building2, 
  Calendar, 
  Users,
  X
} from 'lucide-react';

interface Company {
  id: string;
  name: string;
}

interface Employee {
  id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

interface Project {
  id: string;
  name: string;
  code?: string;
  description?: string;
  companyId: string;
  company?: Company;
  status: 'PLANNED' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
  startDate?: string;
  endDate?: string;
  employeeIds?: string[];
  employees?: Employee[];
}

export default function ProjectsModule() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState<string>('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');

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
    try {
      const token = getToken();
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const [projRes, compRes, empRes] = await Promise.all([
        fetch(getApiUrl('/api/projects'), { headers }),
        fetch(getApiUrl('/api/companies'), { headers }).catch(() => null),
        fetch(getApiUrl('/api/employees'), { headers }).catch(() => null)
      ]);

      if (!projRes.ok) {
        const errBody = await projRes.text().catch(() => '');
        throw new Error(`Failed to fetch projects (Status ${projRes.status}): ${errBody || projRes.statusText}`);
      }

      const projJson = await projRes.json();
      const projList = Array.isArray(projJson) ? projJson : (projJson.data || projJson.projects || projJson.result || []);
      setProjects(projList);

      if (compRes && compRes.ok) {
        const compJson = await compRes.json().catch(() => []);
        const compList = Array.isArray(compJson) ? compJson : (compJson.data || compJson.companies || compJson.result || []);
        setCompanies(compList);
      }

      if (empRes && empRes.ok) {
        const empJson = await empRes.json().catch(() => []);
        const empList = Array.isArray(empJson) ? empJson : (empJson.data || empJson.employees || empJson.result || []);
        setEmployees(empList);
      }
    } catch (err: any) {
      console.error('Projects fetch error:', err);
      setError(err.message || 'An error occurred while loading projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    setActionLoading(true);
    setError(null);
    try {
      const token = getToken();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(getApiUrl(`/api/projects/${id}`), {
        method: 'DELETE',
        headers
      });

      if (!res.ok) throw new Error('Failed to delete project');

      setSuccess('Project deleted successfully!');
      setProjects(prev => prev.filter(p => p.id !== id));
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Active</span>;
      case 'PLANNED':
        return <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200">Planned</span>;
      case 'ON_HOLD':
        return <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200">On Hold</span>;
      case 'COMPLETED':
        return <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">Completed</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full border border-red-200">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full">{status || 'Unknown'}</span>;
    }
  };

  const filteredProjects = projects.filter(proj => {
    if (!proj || !proj.name) return false;
    const matchesSearch = proj.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (proj.code && proj.code.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCompany = selectedCompanyFilter === 'ALL' || proj.companyId === selectedCompanyFilter;
    const matchesStatus = selectedStatusFilter === 'ALL' || proj.status === selectedStatusFilter;
    return matchesSearch && matchesCompany && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-1">
              <FolderKanban className="w-4 h-4" />
              <span>HR Management System</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Projects Management
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Track organizational initiatives, timelines, and staff assignments.
            </p>
          </div>

          <a
            href="/dashboard/projects/create"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Add Project</span>
          </a>
        </div>

        {/* Feedback Banners */}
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

        {/* Filters and Search */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects by name or code..."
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

          <div>
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            >
              <option value="ALL">All Statuses</option>
              <option value="PLANNED">Planned</option>
              <option value="ACTIVE">Active</option>
              <option value="ON_HOLD">On Hold</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center p-16 space-y-4">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
              <p className="text-sm text-slate-500 font-medium">Loading projects...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center p-16 space-y-3">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                <FolderKanban className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No Projects Found</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Get started by adding your first project or adjust your filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/75 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-4 px-6">Project Name</th>
                    <th className="py-4 px-6">Company</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6">Timeline</th>
                    <th className="py-4 px-6">Team</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredProjects.map((proj) => {
                    const comp = companies.find(c => c.id === proj.companyId) || proj.company;
                    const assignedEmps = employees.filter(e => proj.employeeIds?.includes(e.id)) || proj.employees || [];

                    return (
                      <tr key={proj.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-900">{proj.name}</div>
                          {proj.code && (
                            <span className="inline-block mt-0.5 text-xs bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                              {proj.code}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2 text-slate-700">
                            <Building2 className="w-4 h-4 text-slate-400" />
                            <span>{comp ? comp.name : 'Unassigned'}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          {getStatusBadge(proj.status)}
                        </td>
                        <td className="py-4 px-6 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{proj.startDate ? new Date(proj.startDate).toLocaleDateString() : 'N/A'} → {proj.endDate ? new Date(proj.endDate).toLocaleDateString() : 'N/A'}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                            <Users className="w-3.5 h-3.5 text-slate-400" />
                            <span>{assignedEmps.length} Assigned</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right space-x-2">
                          <a
                            href={`/dashboard/projects/${proj.id}/edit`}
                            className="p-2 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-lg transition-colors inline-flex items-center justify-center"
                            title="Edit Project"
                          >
                            <Edit3 className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDelete(proj.id)}
                            disabled={actionLoading}
                            className="p-2 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-lg transition-colors inline-flex items-center justify-center"
                            title="Delete Project"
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
    </div>
  );
}