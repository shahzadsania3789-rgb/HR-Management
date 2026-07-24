"use client";

import React, { useState, useEffect, useCallback } from "react";

interface Company {
  id: string | number;
  name: string;
}

interface Designation {
  id: string | number;
  title: string;
}

interface Employee {
  id: string | number;
  firstName: string;
  lastName: string;
  employeeCode?: string;
}

interface EmployeeFormData {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  joiningDate: string;
  status: "ACTIVE" | "INACTIVE";
  companyId: string;
  designationId: string;
  managerId: string;
}

export default function CreateEmployeePage() {
  const [formData, setFormData] = useState<EmployeeFormData>({
    employeeCode: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    joiningDate: new Date().toISOString().split("T")[0],
    status: "ACTIVE",
    companyId: "",
    designationId: "",
    managerId: "",
  });

  const [companies, setCompanies] = useState<Company[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [fetchingDropdowns, setFetchingDropdowns] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [manualTokenInput, setManualTokenInput] = useState<string>("");
  const [showTokenModal, setShowTokenModal] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setAuthToken(token);
    } else {
      setShowTokenModal(true);
      setFetchingDropdowns(false);
    }
  }, []);

  const fetchDropdownData = useCallback(async (token: string) => {
    setFetchingDropdowns(true);
    setError(null);
    try {
      const [compRes, desRes, empRes] = await Promise.all([
        fetch("/api/companies", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/designations", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/employees", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (compRes.status === 401 || desRes.status === 401 || empRes.status === 401) {
        setShowTokenModal(true);
        throw new Error("Authentication failed or token expired.");
      }

      const compData = await compRes.json();
      const desData = await desRes.json();
      const empData = await empRes.json();

      setCompanies(Array.isArray(compData) ? compData : compData.companies || compData.data || []);
      setDesignations(Array.isArray(desData) ? desData : desData.designations || desData.data || []);
      setEmployees(Array.isArray(empData) ? empData : empData.employees || empData.data || []);
    } catch (err: any) {
      setError(err.message || "Failed to load reference data for dropdowns.");
    } finally {
      setFetchingDropdowns(false);
    }
  }, []);

  useEffect(() => {
    if (authToken) {
      fetchDropdownData(authToken);
    }
  }, [authToken, fetchDropdownData]);

  const handleSaveToken = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualTokenInput.trim()) {
      const token = manualTokenInput.trim();
      localStorage.setItem("authToken", token);
      setAuthToken(token);
      setShowTokenModal(false);
      setError(null);
      fetchDropdownData(token);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const token = localStorage.getItem("authToken");
    if (!token) {
      setShowTokenModal(true);
      setLoading(false);
      setError("Authentication required. Please provide your JWT token.");
      return;
    }

    try {
      // Build payload matching exact Prisma model specifications
      const payload = {
        employeeCode: formData.employeeCode.trim() || undefined,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        address: formData.address.trim() || undefined,
        joiningDate: formData.joiningDate ? new Date(formData.joiningDate).toISOString() : new Date().toISOString(),
        status: formData.status,
        companyId: formData.companyId ? Number(formData.companyId) : undefined,
        designationId: formData.designationId ? Number(formData.designationId) : undefined,
        managerId: formData.managerId ? Number(formData.managerId) : null,
      };

      const response = await fetch("/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          setShowTokenModal(true);
        }
        throw new Error(data.message || data.error || "Failed to create employee record.");
      }

      setSuccessMessage("Employee successfully created! Redirecting...");
      setTimeout(() => {
        window.location.href = "/dashboard/employees";
      }, 1000);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred while creating employee.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Navigation & Token Helper Control */}
      <div className="mb-6 flex items-center justify-between">
        <a
          href="/dashboard/employees"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 flex items-center gap-1"
        >
          &larr; Back to Employees
        </a>
        <button
          onClick={() => setShowTokenModal(true)}
          className="text-xs bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-3 py-1.5 rounded transition"
        >
          {authToken ? "🔑 Update Auth Token" : "⚠️ Set Auth Token"}
        </button>
      </div>

      {/* Token Modal / Banner */}
      {showTokenModal && (
        <div className="mb-6 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-bold text-yellow-800 dark:text-yellow-200 mb-1">
            JWT Token Authentication Required
          </h3>
          <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-3">
            Your backend requires <code className="bg-yellow-100 dark:bg-yellow-800 px-1 py-0.5 rounded">Authorization: Bearer &lt;token&gt;</code>. Please input your JWT token to store it in <code className="bg-yellow-100 dark:bg-yellow-800 px-1 py-0.5 rounded">localStorage.setItem(&quot;authToken&quot;, ...)</code>.
          </p>
          <form onSubmit={handleSaveToken} className="flex gap-2">
            <input
              type="text"
              placeholder="Paste your JWT token here..."
              value={manualTokenInput}
              onChange={(e) => setManualTokenInput(e.target.value)}
              className="flex-1 text-xs px-3 py-2 border border-yellow-300 dark:border-yellow-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-yellow-500"
            />
            <button
              type="submit"
              className="bg-yellow-600 hover:bg-yellow-700 text-white text-xs px-4 py-2 rounded font-medium shadow-sm transition"
            >
              Save Token
            </button>
          </form>
        </div>
      )}

      {/* Main Form Card */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Create New Employee
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Add a new staff member matching your PostgreSQL Prisma schema.
          </p>
        </div>

        {fetchingDropdowns ? (
          <div className="py-16 text-center text-sm text-gray-500 dark:text-gray-400">
            Loading company, designation, and manager dropdown options...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
            {/* Error Banner */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded text-sm">
                {error}
              </div>
            )}

            {/* Success Banner */}
            {successMessage && (
              <div className="bg-green-50 dark:bg-green-900/30 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-300 px-4 py-3 rounded text-sm">
                {successMessage}
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Employee Code */}
              <div>
                <label
                  htmlFor="employeeCode"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Employee Code
                </label>
                <input
                  type="text"
                  name="employeeCode"
                  id="employeeCode"
                  value={formData.employeeCode}
                  onChange={handleChange}
                  placeholder="EMP-001"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Status */}
              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="status"
                  id="status"
                  required
                  value={formData.status}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>

              {/* First Name */}
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Last Name */}
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john.doe@company.com"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Company Dropdown */}
              <div>
                <label
                  htmlFor="companyId"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Company
                </label>
                <select
                  name="companyId"
                  id="companyId"
                  value={formData.companyId}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="">Select Company</option>
                  {companies.map((comp) => (
                    <option key={comp.id} value={comp.id}>
                      {comp.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Designation Dropdown */}
              <div>
                <label
                  htmlFor="designationId"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Designation
                </label>
                <select
                  name="designationId"
                  id="designationId"
                  value={formData.designationId}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="">Select Designation</option>
                  {designations.map((des) => (
                    <option key={des.id} value={des.id}>
                      {des.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Manager Dropdown */}
              <div>
                <label
                  htmlFor="managerId"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Manager
                </label>
                <select
                  name="managerId"
                  id="managerId"
                  value={formData.managerId}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="">None (No Manager)</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.firstName} {emp.lastName} {emp.employeeCode ? `(${emp.employeeCode})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Joining Date */}
              <div>
                <label
                  htmlFor="joiningDate"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Joining Date
                </label>
                <input
                  type="date"
                  name="joiningDate"
                  id="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Address
                </label>
                <textarea
                  name="address"
                  id="address"
                  rows={3}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Employee St, City, Country"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <a
                href="/dashboard/employees"
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none"
              >
                Cancel
              </a>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create Employee"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}