"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import {
  Building2,
  Briefcase,
  UserCheck,
  Calendar,
  ArrowLeft,
  Edit3,
  Trash2,
  Save,
  X,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  MapPin,
  ShieldAlert,
} from "lucide-react";

interface Company {
  id: string;
  name: string;
}

interface Designation {
  id: string;
  name?: string;
  title?: string;
  companyId?: string;
}

interface Manager {
  id: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email: string;
}

interface Employee {
  id: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email: string;
  phone?: string;
  address?: string;
  status: string;
  joinedDate: string;
  companyId: string;
  designationId: string;
  managerId?: string;
  company?: Company;
  designation?: Designation;
  manager?: Manager;
}

export default function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const employeeId = resolvedParams.id;
  const router = useRouter();

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [allEmployees, setAllEmployees] = useState<Employee[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    status: "",
    companyId: "",
    designationId: "",
    managerId: "",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchEmployeeData();
  }, [employeeId]);

  const fetchEmployeeData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [empRes, desRes, compRes, allEmpRes] = await Promise.all([
        apiFetch(`/api/employees/${employeeId}`),
        apiFetch("/api/designations"),
        apiFetch("/api/companies"),
        apiFetch("/api/employees"),
      ]);

      const empData: Employee = empRes;
      
      const desData: Designation[] = Array.isArray(desRes) 
        ? desRes 
        : desRes.designations || desRes.data || [];

      const compData: Company[] = Array.isArray(compRes) 
        ? compRes 
        : compRes.companies || compRes.data || [];

      const allEmpData: Employee[] = Array.isArray(allEmpRes) 
        ? allEmpRes 
        : allEmpRes.employees || allEmpRes.data || [];

      setEmployee(empData);
      setDesignations(desData);
      setCompanies(compData);
      setAllEmployees(allEmpData);

      // Support split first/last name or combined name property
      let fName = empData.firstName || "";
      let lName = empData.lastName || "";
      if ((!fName || !lName) && empData.name) {
        const parts = empData.name.trim().split(" ");
        fName = parts[0] || "";
        lName = parts.slice(1).join(" ") || "";
      }

      setFormData({
        firstName: fName,
        lastName: lName,
        email: empData.email || "",
        phone: empData.phone || "",
        address: empData.address || "",
        status: empData.status || "ACTIVE",
        companyId: empData.companyId || "",
        designationId: empData.designationId || "",
        managerId: empData.managerId || "",
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError(null);
      setSuccessMessage(null);

      const payload = {
        ...formData,
        name: `${formData.firstName} ${formData.lastName}`.trim(),
      };

      const updatedEmployee = await apiFetch(`/api/employees/${employeeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setEmployee(updatedEmployee);
      setIsEditing(false);
      setSuccessMessage("Employee updated successfully.");
      await fetchEmployeeData();
    } catch (err: any) {
      setError(err.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setError(null);

      await apiFetch(`/api/employees/${employeeId}`, {
        method: "DELETE",
      });

      router.push("/dashboard/employees");
    } catch (err: any) {
      setError(err.message || "Failed to delete employee.");
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium text-gray-600">
            Loading employee details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !employee) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex flex-col items-center text-center">
          <AlertCircle className="w-10 h-10 text-red-500 mb-2" />
          <h2 className="text-lg font-semibold text-red-800">
            Error Loading Profile
          </h2>
          <p className="text-sm text-red-600 mt-1">{error}</p>
          <button
            onClick={() => router.push("/dashboard/employees")}
            className="mt-4 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50 transition"
          >
            Back to Employees
          </button>
        </div>
      </div>
    );
  }

  const getDesignationName = (des?: Designation) => {
    if (!des) {
      const found = designations.find((d) => d.id === employee?.designationId);
      if (found) return found.title || found.name || "Unassigned";
      return "Unassigned";
    }
    return des.title || des.name || "Unassigned";
  };

  const getEmployeeDisplayName = (emp: Employee) => {
    if (emp.firstName && emp.lastName) return `${emp.firstName} ${emp.lastName}`;
    return emp.name || emp.email;
  };

  const filteredDesignations = designations.filter((d) => {
    if (!formData.companyId || !d.companyId) return true;
    return String(d.companyId) === String(formData.companyId);
  });

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={() => router.push("/dashboard/employees")}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Employee Directory
        </button>

        <div className="flex items-center gap-3">
          {!isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-medium shadow-sm hover:bg-red-50 transition"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50 transition"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          )}
        </div>
      </div>

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium">
          {successMessage}
        </div>
      )}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}

      {!isEditing ? (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700" />
            <div className="px-6 pb-6 pt-0 relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12">
              <div className="flex items-end gap-4">
                <div className="w-24 h-24 rounded-2xl bg-white border-4 border-white shadow-md flex items-center justify-center text-2xl font-bold text-blue-600 bg-blue-50">
                  {employee ? getEmployeeDisplayName(employee)[0]?.toUpperCase() : "E"}
                </div>
                <div className="mb-1">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {employee ? getEmployeeDisplayName(employee) : ""}
                  </h1>
                  <p className="text-sm text-gray-500 font-medium">
                    {getDesignationName(employee?.designation)}
                  </p>
                </div>
              </div>

              <div>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                    employee?.status === "ACTIVE"
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                      : "bg-gray-100 text-gray-800 border border-gray-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                      employee?.status === "ACTIVE"
                        ? "bg-emerald-500"
                        : "bg-gray-500"
                    }`}
                  />
                  {employee?.status}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
              <h2 className="text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">
                Contact Information
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                  <span className="truncate">{employee?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{employee?.phone || "Not Provided"}</span>
                </div>
                <div className="flex items-start gap-3 text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <span>{employee?.address || "Not Provided"}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4 md:col-span-2">
              <h2 className="text-base font-semibold text-gray-900 border-b border-gray-100 pb-3">
                Employment & Organization
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    Company Details
                  </div>
                  <p className="text-gray-900 font-semibold pl-6">
                    {employee?.company?.name ||
                      companies.find((c) => c.id === employee?.companyId)?.name ||
                      "Unassigned"}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                    Designation Details
                  </div>
                  <p className="text-gray-900 font-semibold pl-6">
                    {getDesignationName(employee?.designation)}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <UserCheck className="w-4 h-4 text-blue-600" />
                    Manager Details
                  </div>
                  <p className="text-gray-900 font-semibold pl-6">
                    {employee?.manager
                      ? getEmployeeDisplayName(employee.manager as Employee)
                      : employee?.managerId
                      ? getEmployeeDisplayName(
                          allEmployees.find((e) => e.id === employee.managerId) || {
                            email: "Assigned Manager",
                          }
                        )
                      : "No Manager Assigned"}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    Joined Date
                  </div>
                  <p className="text-gray-900 font-semibold pl-6">
                    {employee?.joinedDate
                      ? new Date(employee.joinedDate).toLocaleDateString(
                          undefined,
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )
                      : "Not Available"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="border-b border-gray-100 pb-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Edit Employee Profile
            </h2>
            <p className="text-sm text-gray-500">
              Update personal details, company assignments, and designations.
            </p>
          </div>

          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Residential Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company
                </label>
                <select
                  name="companyId"
                  value={formData.companyId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select Company</option>
                  {companies.map((comp) => (
                    <option key={comp.id} value={comp.id}>
                      {comp.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Designation
                </label>
                <select
                  name="designationId"
                  value={formData.designationId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select Designation</option>
                  {filteredDesignations.map((des) => (
                    <option key={des.id} value={des.id}>
                      {des.title || des.name || "Unnamed Designation"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reporting Manager
                </label>
                <select
                  name="managerId"
                  value={formData.managerId}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">No Manager (Self / Top Level)</option>
                  {allEmployees
                    .filter((emp) => emp.id !== employeeId)
                    .map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {getEmployeeDisplayName(emp)}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="ON_LEAVE">On Leave</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition disabled:opacity-50"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Confirm Deletion
              </h3>
            </div>
            <p className="text-sm text-gray-600">
              Are you sure you want to delete employee{" "}
              <strong className="text-gray-900">
                {employee ? getEmployeeDisplayName(employee) : ""}
              </strong>
              ? This action cannot be undone and will permanently remove all
              associated database records.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-red-700 transition disabled:opacity-50"
              >
                {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}