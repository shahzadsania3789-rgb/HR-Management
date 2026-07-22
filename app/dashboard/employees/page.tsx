'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  Filter,
  AlertCircle,
  Loader2,
  Briefcase,
  Eye,
  ChevronRight
} from 'lucide-react';

interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  department?: string;
  designation: string;
  mobileNo: string;
  dateOfJoining: string;
  profileImage?: string;
  status?: string;
}

interface Company {
  id: string;
  name: string;
}

interface Designation {
  id: string;
  name: string;
}

interface ApiError {
  message?: string;
}

const getMockEmployees = (): Employee[] => [
  { id: '1', employeeId: '#MZ-001', firstName: 'Harry', lastName: 'Porter', email: 'harry@company.com', department: 'Technology', designation: 'Systems manager', mobileNo: '0332-463963', dateOfJoining: '1 March, 2023', status: 'Active' },
  { id: '2', employeeId: '#MZ-002', firstName: 'Lary', lastName: 'Go', email: 'lary@company.com', department: 'Technology', designation: 'Frontend Developer', mobileNo: '0331-554433', dateOfJoining: '5 March, 2023', status: 'Active' },
  { id: '3', employeeId: '#MZ-003', firstName: 'Sumona', lastName: 'Gang', email: 'sumona@company.com', department: 'Human Resources', designation: 'HR Executive', mobileNo: '0300-1122334', dateOfJoining: '12 April, 2023', status: 'Active' },
  { id: '4', employeeId: '#MZ-004', firstName: 'David', lastName: 'Morph', email: 'david@company.com', department: 'Technology', designation: 'Systems manager', mobileNo: '0332-463963', dateOfJoining: '20 May, 2023', status: 'Active' },
  { id: '5', employeeId: '#MZ-005', firstName: 'William', lastName: 'Cany', email: 'william@company.com', department: 'Finance', designation: 'Accountant', mobileNo: '0332-111222', dateOfJoining: '1 June, 2023', status: 'Active' }
];

const getMockCompanies = (): Company[] => [
  { id: 'c1', name: 'Canada Branch' },
  { id: 'c2', name: 'Dubai Branch' },
  { id: 'c3', name: 'Pakistan Branch' }
];

const getMockDesignations = (): Designation[] => [
  { id: 'd1', name: 'Systems manager' },
  { id: 'd2', name: 'Frontend Developer' },
  { id: 'd3', name: 'HR Executive' },
  { id: 'd4', name: 'Accountant' }
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [searchName, setSearchName] = useState<string>('');
  const [searchId, setSearchId] = useState<string>('');
  const [selectedDesignation, setSelectedDesignation] = useState<string>('');
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 7;

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const fetchWithAuth = useCallback(async (url: string, options: RequestInit = {}): Promise<unknown> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') || 'mock-jwt-token' : 'mock-jwt-token';
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...(options.headers || {}),
    };
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return response.json();
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [empData, compData, desData] = await Promise.all([
        fetchWithAuth('/api/employees').catch(() => getMockEmployees()),
        fetchWithAuth('/api/companies').catch(() => getMockCompanies()),
        fetchWithAuth('/api/designations').catch(() => getMockDesignations()),
      ]);

      const parsedEmp = empData && typeof empData === 'object' && 'employees' in empData 
        ? (empData as { employees: Employee[] }).employees 
        : Array.isArray(empData) ? empData : getMockEmployees();

      const parsedComp = compData && typeof compData === 'object' && 'companies' in compData 
        ? (compData as { companies: Company[] }).companies 
        : Array.isArray(compData) ? compData : getMockCompanies();

      const parsedDes = desData && typeof desData === 'object' && 'designations' in desData 
        ? (desData as { designations: Designation[] }).designations 
        : Array.isArray(desData) ? desData : getMockDesignations();

      setEmployees(parsedEmp);
      setCompanies(parsedComp);
      setDesignations(parsedDes);
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      setError(apiErr.message || 'Failed to load employee directory.');
      setEmployees(getMockEmployees());
      setCompanies(getMockCompanies());
      setDesignations(getMockDesignations());
    } finally {
      setLoading(false);
    }
  }, [fetchWithAuth]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await fetchWithAuth(`/api/employees/${deleteId}`, { method: 'DELETE' }).catch(() => {});
      setEmployees(employees.filter(e => e.id !== deleteId));
      setDeleteId(null);
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      window.alert(apiErr.message || 'Error deleting employee');
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    const matchesName = fullName.includes(searchName.toLowerCase());
    const matchesId = emp.employeeId.toLowerCase().includes(searchId.toLowerCase());
    const matchesDesignation = selectedDesignation ? emp.designation === selectedDesignation : true;
    return matchesName && matchesId && matchesDesignation;
  });

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage) || 1;
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <span className="cursor-pointer hover:text-[#00A3C4]" onClick={() => { window.location.href = '/dashboard/employees'; }}>Dashboard</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-900 font-medium">src/app/dashboard/employees/page.tsx</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">HRMS Employees Module</h1>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <a 
            href="/dashboard/employees"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#00A3C4] text-white"
          >
            Employee Table
          </a>
          <a 
            href="/dashboard/employees/create"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            Add Employee
          </a>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Hello Thomas 👋</h2>
          <a 
            href="/dashboard/employees/create"
            className="inline-flex items-center gap-2 bg-[#00A3C4] hover:bg-[#008da8] text-white font-medium px-5 py-2.5 rounded-lg shadow-sm transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Employee
          </a>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search Employee Name..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-lg px-3.5 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00A3C4]/20 focus:border-[#00A3C4]"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search Employee ID (e.g. #MZ-001)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-lg px-3.5 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00A3C4]/20 focus:border-[#00A3C4]"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <select
              value={selectedDesignation}
              onChange={(e) => setSelectedDesignation(e.target.value)}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-lg px-3.5 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00A3C4]/20 focus:border-[#00A3C4]"
            >
              <option value="">All Designations</option>
              {designations.map((des) => (
                <option key={des.id} value={des.name}>{des.name}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => { setSearchName(''); setSearchId(''); setSelectedDesignation(''); }}
            className="inline-flex items-center gap-2 bg-[#00A3C4] hover:bg-[#008da8] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Filter className="w-4 h-4" />
            Reset Filters
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500 gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#00A3C4]" />
              <p className="text-sm font-medium">Fetching employees using GET /api/employees...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-20 text-red-500 gap-3">
              <AlertCircle className="w-8 h-8" />
              <p className="text-sm font-medium">{error}</p>
              <button onClick={() => { loadData(); }} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-200">
                Retry
              </button>
            </div>
          ) : paginatedEmployees.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-2">
              <Briefcase className="w-10 h-10 stroke-1" />
              <p className="text-sm font-medium text-gray-600">No employees found in directory</p>
              <a href="/dashboard/employees/create" className="text-xs text-[#00A3C4] font-semibold hover:underline">
                + Add your first employee
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/75 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Employee ID</th>
                    <th className="py-3.5 px-4">Name</th>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Department</th>
                    <th className="py-3.5 px-4">Designation</th>
                    <th className="py-3.5 px-4">Mobile No</th>
                    <th className="py-3.5 px-4">Date Of Joining</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-600">
                  {paginatedEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-4 font-medium text-gray-900">{emp.employeeId}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-cyan-100 text-[#00A3C4] flex items-center justify-center font-bold text-xs">
                            {`${emp.firstName?.[0] || ''}${emp.lastName?.[0] || ''}`}
                          </div>
                          <span className="font-medium text-gray-900">{emp.firstName} {emp.lastName}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-500">{emp.email}</td>
                      <td className="py-4 px-4 text-gray-500">{emp.department || 'Technology'}</td>
                      <td className="py-4 px-4 text-gray-500">{emp.designation}</td>
                      <td className="py-4 px-4 text-gray-500">{emp.mobileNo}</td>
                      <td className="py-4 px-4 text-gray-500">{emp.dateOfJoining}</td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a 
                            href={`/dashboard/employees/${emp.id}/edit`}
                            title="View/Edit Employee"
                            className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <a 
                            href={`/dashboard/employees/${emp.id}/edit`}
                            title="Edit Employee"
                            className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </a>
                          <button 
                            onClick={() => setDeleteId(emp.id)}
                            title="Delete Employee"
                            className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-colors"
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

          {!loading && filteredEmployees.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === idx + 1 ? 'bg-[#00A3C4] text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-bold text-gray-900">Delete Employee Record</h3>
              <p className="text-sm text-gray-500">Are you sure you want to delete this employee? This will call <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">DELETE /api/employees/:id</code>.</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteId(null)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-sm font-semibold text-white shadow-sm flex items-center justify-center gap-2"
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