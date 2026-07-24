'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Briefcase, 
  DollarSign, 
  FolderKanban, 
  LogOut, 
  Search, 
  Bell, 
  Mail, 
  Globe, 
  Maximize2, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight, 
  Eye, 
  Edit, 
  Trash2, 
  AlertCircle, 
  Loader2, 
  TrendingUp,
  Inbox
} from 'lucide-react';
import {useRouter} from "next/navigation"

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  mobile: string;
  dateOfJoining: string;
  avatar: string;
}

interface Project {
  id: string;
  name: string;
  client: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  deadline: string;
  progress: number;
}

interface CompanyStat {
  name: string;
  employees: number;
}

interface DashboardData {
  totalCompanies: number;
  totalEmployees: number;
  totalProjects: number;
  totalSalaries: string;
  recentEmployees: Employee[];
  recentProjects: Project[];
  projectStatusStats: {
    completed: number;
    inProgress: number;
    pending: number;
  };
  companyStats: CompanyStat[];
}

interface SidebarProps {
  sidebarOpen: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

function Sidebar({ sidebarOpen, activeTab, setActiveTab }: SidebarProps) {
  const router = useRouter();


  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Companies', icon: Building2, path: '/dashboard/companies' },
    { name: 'Employees', icon: Users, path: '/dashboard/employees' },
    { name: 'Designations', icon: Briefcase, path: '/dashboard/designations' },
    { name: 'Salaries', icon: DollarSign, path: '/dashboard/salaries' },
    { name: 'Projects', icon: FolderKanban, path: '/dashboard/projects' },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#00a3cc] text-white flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="h-20 flex items-center px-6 gap-3">
        <div className="flex items-center font-bold text-2xl tracking-wider">
          <span className="text-white text-3xl font-extrabold mr-1"></span>manez
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name);
                router.push(item.path);
              }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-[#008fb3] text-white font-semibold shadow-inner' : 'text-cyan-100 hover:bg-[#008fb3]/50 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 text-cyan-200" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#008fb3]">
        <button
          onClick={() => {
            localStorage.removeItem('authToken');
            window.location.href = '/login';
          }}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-lg text-sm font-medium text-cyan-100 hover:bg-[#008fb3]/50 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5 text-cyan-200" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: string;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

function Navbar({ sidebarOpen, setSidebarOpen, activeTab, searchTerm, setSearchTerm }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 h-20 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            Hello Thomas <span className="inline-block animate-bounce">👋</span>
          </h1>
          <div className="text-xs text-gray-400 mt-0.5">
            Home <span className="mx-1">&gt;</span> <span className="text-gray-600 font-medium">{activeTab}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Here ..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800"
          />
        </div>

        <button className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-[#00a3cc]">
          <Globe className="w-4 h-4 text-gray-400" />
          <span>English</span>
          <ChevronDown className="w-3 h-3 text-gray-400" />
        </button>

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative hidden sm:block">
          <Maximize2 className="w-4 h-4" />
        </button>

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <Mail className="w-5 h-5" />
        </button>

        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          <Bell className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
              alt="Jhon Smith" 
              className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-sm"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-sm font-semibold text-gray-800 leading-tight">Jhon Smith</div>
            <div className="text-[11px] text-emerald-600 font-medium">online</div>
          </div>
        </div>
      </div>
    </header>
  );
}

interface DashboardCardsProps {
  stats: DashboardData | null;
}

function DashboardCards({ stats }: DashboardCardsProps) {
  const cards = [
    { title: 'Total Companies', count: stats?.totalCompanies ?? 0, icon: Building2, color: 'bg-cyan-500', lightColor: 'bg-cyan-50 text-cyan-600' },
    { title: 'Total Employees', count: stats?.totalEmployees ?? 0, icon: Users, color: 'bg-blue-500', lightColor: 'bg-blue-50 text-blue-600' },
    { title: 'Total Projects', count: stats?.totalProjects ?? 0, icon: FolderKanban, color: 'bg-indigo-500', lightColor: 'bg-indigo-50 text-indigo-600' },
    { title: 'Total Salaries', count: stats?.totalSalaries ?? '$0', icon: DollarSign, color: 'bg-emerald-500', lightColor: 'bg-emerald-50 text-emerald-600' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">{card.title}</p>
              <h3 className="text-2xl font-bold text-gray-800">{card.count}</h3>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium mt-2">
                <TrendingUp className="w-3 h-3" /> Real-time backend stats
              </span>
            </div>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${card.lightColor} shadow-sm`}>
              <Icon className="w-7 h-7" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface RecentEmployeesTableProps {
  employees?: Employee[];
  setActiveTab: (tab: string) => void;
}

function RecentEmployeesTable({ employees, setActiveTab }: RecentEmployeesTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-base font-bold text-gray-800">Recent Employees</h3>
        <button onClick={() => setActiveTab('Employees')} className="text-xs font-semibold text-[#00a3cc] hover:underline flex items-center gap-1">
          View All <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wider border-b border-gray-100">
              <th className="py-3 px-6 font-semibold">Employee ID</th>
              <th className="py-3 px-6 font-semibold">Name</th>
              <th className="py-3 px-6 font-semibold">Email</th>
              <th className="py-3 px-6 font-semibold">Department</th>
              <th className="py-3 px-6 font-semibold">Designation</th>
              <th className="py-3 px-6 font-semibold">Mobile No</th>
              <th className="py-3 px-6 font-semibold">Date Of Joining</th>
              <th className="py-3 px-6 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs text-gray-600">
            {employees && employees.length > 0 ? (
              employees.map((emp, index) => (
                <tr key={index} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-4 px-6 font-medium text-gray-800">{emp.id}</td>
                  <td className="py-4 px-6 flex items-center gap-3">
                    <img 
                      src={emp.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} 
                      alt={emp.name} 
                      className="w-8 h-8 rounded-full object-cover" 
                    />
                    <span className="font-semibold text-gray-800">{emp.name}</span>
                  </td>
                  <td className="py-4 px-6 text-gray-500">{emp.email}</td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 bg-cyan-50 text-[#00a3cc] rounded-full text-[11px] font-medium">
                      {emp.department}
                    </span>
                  </td>
                  <td className="py-4 px-6">{emp.designation}</td>
                  <td className="py-4 px-6">{emp.mobile}</td>
                  <td className="py-4 px-6">{emp.dateOfJoining}</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button title="View" className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button title="Edit" className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button title="Delete" className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-16">
                  <div className="flex flex-col items-center justify-center gap-2 text-gray-400">
                    <Inbox className="w-10 h-10 stroke-1" />
                    <p className="text-sm font-medium">No recent employees found from backend.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface ProjectsAndStatsProps {
  projects?: Project[];
  statusStats?: { completed: number; inProgress: number; pending: number };
  companyStats?: CompanyStat[];
  setActiveTab: (tab: string) => void;
}

function ProjectsAndStatsSection({ projects, statusStats, companyStats, setActiveTab }: ProjectsAndStatsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-800">Recent Projects</h3>
          <button onClick={() => setActiveTab('Projects')} className="text-xs font-semibold text-[#00a3cc] hover:underline flex items-center gap-1">
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wider border-b border-gray-100">
                <th className="py-3 px-6 font-semibold">Project ID</th>
                <th className="py-3 px-6 font-semibold">Project Name</th>
                <th className="py-3 px-6 font-semibold">Client</th>
                <th className="py-3 px-6 font-semibold">Deadline</th>
                <th className="py-3 px-6 font-semibold">Status</th>
                <th className="py-3 px-6 font-semibold text-center">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-600">
              {projects && projects.length > 0 ? (
                projects.map((proj, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-4 px-6 font-medium text-gray-800">{proj.id}</td>
                    <td className="py-4 px-6 font-semibold text-gray-800">{proj.name}</td>
                    <td className="py-4 px-6 text-gray-500">{proj.client}</td>
                    <td className="py-4 px-6">{proj.deadline}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                        proj.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                        proj.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {proj.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className="bg-[#00a3cc] h-full rounded-full" style={{ width: `${proj.progress}%` }}></div>
                        </div>
                        <span className="text-[11px] font-semibold text-gray-600">{proj.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-400">
                    No recent projects found from backend.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-base font-bold text-gray-800 mb-4">Project Status Overview</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <div className="text-2xl font-extrabold text-emerald-600">{statusStats?.completed ?? 0}</div>
              <div className="text-[11px] font-medium text-emerald-700 mt-1">Completed</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <div className="text-2xl font-extrabold text-blue-600">{statusStats?.inProgress ?? 0}</div>
              <div className="text-[11px] font-medium text-blue-700 mt-1">In Progress</div>
            </div>
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
              <div className="text-2xl font-extrabold text-amber-600">{statusStats?.pending ?? 0}</div>
              <div className="text-[11px] font-medium text-amber-700 mt-1">Pending</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-base font-bold text-gray-800 mb-4">Company Employee Stats</h3>
          <div className="space-y-4">
            {companyStats && companyStats.length > 0 ? (
              companyStats.map((comp, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-[#00a3cc] flex items-center justify-center font-bold">
                      {comp.name.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-700">{comp.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-100 rounded-full h-2 overflow-hidden hidden sm:block">
                      <div className="bg-[#00a3cc] h-full rounded-full" style={{ width: `${Math.min(comp.employees, 100)}%` }}></div>
                    </div>
                    <span className="font-bold text-gray-800">{comp.employees} Staff</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 text-center py-4">No company stats available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('authToken');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch('/api/dashboard', {
        method: 'GET',
        headers: headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch dashboard data (Status: ${response.status})`);
      }

      const data: DashboardData = await response.json();
      setDashboardData(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred while communicating with the backend.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 text-[#00a3cc] animate-spin" />
          <p className="text-sm font-medium text-gray-600">Fetching live dashboard data from your backend...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 max-w-md w-full text-center">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">Backend Connection Error</h3>
          <p className="text-xs text-gray-500 mb-6">{error}</p>
          <button 
            onClick={fetchDashboardData}
            className="w-full py-3 bg-[#00a3cc] text-white rounded-xl font-semibold text-sm hover:bg-[#008fb3] transition-colors shadow-md"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex text-gray-900">
      <Sidebar 
        sidebarOpen={sidebarOpen} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <div className="flex-1 flex flex-col lg:pl-64">
        <Navbar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          activeTab={activeTab} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'Dashboard' && (
            <>
              <DashboardCards stats={dashboardData} />
              <RecentEmployeesTable 
                employees={dashboardData?.recentEmployees} 
                setActiveTab={setActiveTab} 
              />
              <ProjectsAndStatsSection 
                projects={dashboardData?.recentProjects} 
                statusStats={dashboardData?.projectStatusStats}
                companyStats={dashboardData?.companyStats}
                setActiveTab={setActiveTab}
              />
            </>
          )}

          {activeTab !== 'Dashboard' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center max-w-2xl mx-auto mt-12">
              <div className="w-16 h-16 bg-cyan-50 text-[#00a3cc] rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                {activeTab.charAt(0)}
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{activeTab} Management Module</h2>
              <p className="text-sm text-gray-500 mb-6">
                You are currently viewing the {activeTab} section connected securely to your backend API route (`/api/{activeTab.toLowerCase()}`).
              </p>
              <button 
                onClick={() => setActiveTab('Dashboard')}
                className="px-6 py-2.5 bg-[#00a3cc] text-white rounded-xl text-xs font-semibold hover:bg-[#008fb3] transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}