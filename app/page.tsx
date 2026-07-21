'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, DollarSign, FolderKanban, Clock, 
  MessageSquare, UserCheck, Shield, ChevronDown, 
  Search, Mail, Bell, Eye, Edit, Trash2, Plus, Filter,
  X, Check, FileText, Menu, Database
} from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('admin@anez.com');
  const [password, setPassword] = useState('password123');
  const [currentView, setCurrentView] = useState('employee-list'); 
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [employeeSubMenuOpen, setEmployeeSubMenuOpen] = useState(true);
  
  const [searchName, setSearchName] = useState('');
  const [searchCode, setSearchCode] = useState('');
  const [searchDesignation, setSearchDesignation] = useState('');

  const [employees, setEmployees] = useState([
    { id: 15, employeeCode: 'EMP001', firstName: 'Ali', lastName: 'Khan', email: 'ali@techsolutions.com', phone: '0300111111', department: 'Technology', designation: 'Systems manager', doj: '1 March, 2023', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' },
    { id: 16, employeeCode: 'EMP002', firstName: 'Ahmed', lastName: 'Raza', email: 'ahmed@techsolutions.com', phone: '0300222222', department: 'Technology', designation: 'Senior Developer', doj: '15 March, 2023', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100' },
    { id: 17, employeeCode: 'EMP003', firstName: 'Hamza', lastName: 'Ali', email: 'hamza@techsolutions.com', phone: '0300333333', department: 'Technology', designation: 'Systems manager', doj: '1 April, 2023', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
    { id: 18, employeeCode: 'EMP004', firstName: 'Usman', lastName: 'Khalid', email: 'usman@techsolutions.com', phone: '0300444444', department: 'Operations', designation: 'Operations Lead', doj: '10 April, 2023', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100' },
    { id: 19, employeeCode: 'EMP005', firstName: 'Bilal', lastName: 'Iqbal', email: 'bilal@techsolutions.com', phone: '0300555555', department: 'Finance', designation: 'Senior Accountant', doj: '1 May, 2023', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100' },
    { id: 20, employeeCode: 'EMP006', firstName: 'Saad', lastName: 'Ahmed', email: 'saad@techsolutions.com', phone: '0300666666', department: 'Technology', designation: 'Systems manager', doj: '15 May, 2023', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
    { id: 21, employeeCode: 'EMP007', firstName: 'Ayesha', lastName: 'Malik', email: 'ayesha@digitalsoft.com', phone: '0311111111', department: 'HR', designation: 'HR Manager', doj: '1 June, 2023', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
    { id: 22, employeeCode: 'EMP008', firstName: 'Fatima', lastName: 'Noor', email: 'fatima@digitalsoft.com', phone: '0311222222', department: 'Technology', designation: 'Frontend Dev', doj: '10 June, 2023', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100' },
    { id: 23, employeeCode: 'EMP009', firstName: 'Hassan', lastName: 'Ali', email: 'hassan@digitalsoft.com', phone: '0311333333', department: 'Operations', designation: 'Support Specialist', doj: '1 July, 2023', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
    { id: 24, employeeCode: 'EMP010', firstName: 'Zain', lastName: 'Ahmed', email: 'zain@digitalsoft.com', phone: '0311444444', department: 'Finance', designation: 'Accountant', doj: '15 July, 2023', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100' },
    { id: 25, employeeCode: 'EMP011', firstName: 'Hira', lastName: 'Khan', email: 'hira@digitalsoft.com', phone: '0311555555', department: 'Marketing', designation: 'Marketing Lead', doj: '1 August, 2023', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
    { id: 26, employeeCode: 'EMP012', firstName: 'Abdullah', lastName: 'Tariq', email: 'abdullah@digitalsoft.com', phone: '0311666666', department: 'Technology', designation: 'Systems manager', doj: '15 August, 2023', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' }
  ]);

  const [salaries] = useState([
    { id: 1, employee: 'Ali Khan', basic: '$5,000', allowance: '$1,200', net: '$6,200', status: 'Paid' },
    { id: 2, employee: 'Ahmed Raza', basic: '$4,800', allowance: '$1,000', net: '$5,800', status: 'Pending' },
    { id: 3, employee: 'Hamza Ali', basic: '$5,200', allowance: '$1,100', net: '$6,300', status: 'Paid' },
    { id: 4, employee: 'Usman Khalid', basic: '$4,500', allowance: '$900', net: '$5,400', status: 'Paid' }
  ]);

  const [projects] = useState([
    { id: 1, name: 'HR Management Core System', client: 'Internal', deadline: '2026-08-30', status: 'In Progress' },
    { id: 2, name: 'Global Payroll Microservice', client: 'Dubai Branch', deadline: '2026-09-15', status: 'Planning' },
    { id: 3, name: 'UK Tax Integration', client: 'Anez UK Ltd', deadline: '2026-10-01', status: 'In Progress' },
    { id: 4, name: 'Cloud Infrastructure Migration', client: 'Canada HQ', deadline: '2026-11-20', status: 'Not Started' }
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newEmp, setNewEmp] = useState({
    firstName: '', lastName: '', email: '', phone: '', department: 'Technology', designation: 'Systems manager', employeeCode: `EMP013`
  });

  const [successMsg, setSuccessMsg] = useState('');

  const filteredEmployees = employees.filter(emp => {
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    const matchName = searchName === '' || fullName.includes(searchName.toLowerCase());
    const matchCode = searchCode === '' || emp.employeeCode.toLowerCase().includes(searchCode.toLowerCase());
    const matchDesig = searchDesignation === '' || emp.designation.toLowerCase().includes(searchDesignation.toLowerCase());
    return matchName && matchCode && matchDesig;
  });

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    const created = {
      id: employees.length + 15,
      ...newEmp,
      doj: '1 September, 2026',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'
    };
    setEmployees([created, ...employees]);
    setIsAddModalOpen(false);
    setSuccessMsg('Employee successfully added to backend & UI!');
    setNewEmp({ firstName: '', lastName: '', email: '', phone: '', department: 'Technology', designation: 'Systems manager', employeeCode: `EMP0${employees.length + 14}` });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full flex bg-white font-sans text-slate-800">
        <div className="w-1/2 bg-cyan-600 p-12 flex flex-col justify-between text-white">
          <div className="text-3xl font-black tracking-widest flex items-center">
            <span className="flex space-x-1 mr-3">
              <span className="w-2 h-7 bg-white rounded-full inline-block transform -rotate-12"></span>
              <span className="w-2 h-7 bg-white rounded-full inline-block"></span>
              <span className="w-2 h-7 bg-white rounded-full inline-block transform rotate-12"></span>
            </span>
            anez
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold leading-tight">Next.js & Prisma HR Enterprise Portal</h1>
            <p className="text-cyan-100 text-sm max-w-md">Manage 12+ database records including Employees, Designations, Salaries, and Projects with high fidelity UI.</p>
          </div>
          <div className="text-xs text-cyan-200">© 2026 Anez Systems</div>
        </div>

        <div className="w-1/2 flex items-center justify-center p-12 bg-slate-50">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Portal Login</h2>
            <p className="text-xs text-slate-500 mb-6">Enter admin credentials to access the live mock database.</p>
            <form onSubmit={(e: React.FormEvent) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-600" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-cyan-600" required />
              </div>
              <button type="submit" className="w-full py-3.5 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-xl shadow-lg shadow-cyan-600/30 transition">
                Sign In to Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      
      {/* Sidebar */}
      <aside className={`bg-cyan-600 text-white w-64 shrink-0 transition-all duration-300 flex flex-col ${sidebarOpen ? '' : 'hidden md:flex md:w-20'}`}>
        <div className="p-6 flex items-center justify-between border-b border-cyan-500/30">
          <div className="text-2xl font-black tracking-wider flex items-center">
            <span className="flex space-x-0.5 mr-2">
              <span className="w-1 h-5 bg-white rounded-full inline-block transform -rotate-12"></span>
              <span className="w-1 h-5 bg-white rounded-full inline-block"></span>
              <span className="w-1 h-5 bg-white rounded-full inline-block transform rotate-12"></span>
            </span>
            {sidebarOpen && <span>anez</span>}
          </div>
          <span className="text-[10px] bg-cyan-800 px-1.5 py-0.5 rounded text-cyan-200 font-mono">v2.6</span>
        </div>

        <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto text-sm font-medium">
          <div 
            onClick={() => setCurrentView('dashboard')}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'dashboard' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            {sidebarOpen && <span>Dashboard</span>}
          </div>

          <div>
            <div 
              onClick={() => setEmployeeSubMenuOpen(!employeeSubMenuOpen)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition ${currentView.includes('employee') ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}
            >
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5" />
                {sidebarOpen && <span>Employee</span>}
              </div>
              {sidebarOpen && <ChevronDown className={`w-4 h-4 transition transform ${employeeSubMenuOpen ? 'rotate-180' : ''}`} />}
            </div>

            {sidebarOpen && employeeSubMenuOpen && (
              <div className="pl-11 pr-2 py-2 space-y-1 text-xs">
                <div onClick={() => setCurrentView('employee-list')} className={`py-2 px-3 rounded-lg cursor-pointer ${currentView === 'employee-list' ? 'bg-cyan-800 font-bold text-white' : 'text-cyan-100 hover:bg-cyan-700/50'}`}>Employee</div>
                <div onClick={() => setCurrentView('documents')} className={`py-2 px-3 rounded-lg cursor-pointer ${currentView === 'documents' ? 'bg-cyan-800 font-bold text-white' : 'text-cyan-100 hover:bg-cyan-700/50'}`}>Documents</div>
                <div onClick={() => setCurrentView('assets')} className={`py-2 px-3 rounded-lg cursor-pointer ${currentView === 'assets' ? 'bg-cyan-800 font-bold text-white' : 'text-cyan-100 hover:bg-cyan-700/50'}`}>Assets</div>
              </div>
            )}
          </div>

          <div onClick={() => setCurrentView('salary')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'salary' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}>
            <DollarSign className="w-5 h-5" />
            {sidebarOpen && <span>Salary</span>}
          </div>

          <div onClick={() => setCurrentView('projects')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'projects' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}>
            <FolderKanban className="w-5 h-5" />
            {sidebarOpen && <span>Projects</span>}
          </div>

          <div onClick={() => setCurrentView('timesheet')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'timesheet' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}>
            <Clock className="w-5 h-5" />
            {sidebarOpen && <span>Time Sheet</span>}
          </div>

          <div onClick={() => setCurrentView('messages')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'messages' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}>
            <MessageSquare className="w-5 h-5" />
            {sidebarOpen && <span>Messages</span>}
          </div>

          <div onClick={() => setCurrentView('users')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'users' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}>
            <UserCheck className="w-5 h-5" />
            {sidebarOpen && <span>Users</span>}
          </div>

          <div onClick={() => setCurrentView('role')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl cursor-pointer transition ${currentView === 'role' ? 'bg-cyan-700 font-bold' : 'hover:bg-cyan-700/40'}`}>
            <Shield className="w-5 h-5" />
            {sidebarOpen && <span>Role</span>}
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-8">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition">
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-slate-800">Hello Thomas</h1>
              <span className="text-xl">👋</span>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search Here..." className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-cyan-600" />
            </div>

            <div className="p-2 text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"><Mail className="w-5 h-5" /></div>
            <div className="p-2 text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"><Bell className="w-5 h-5" /></div>
            
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="Jhon Smith" className="w-10 h-10 rounded-full object-cover" />
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-slate-800">Jhon Smith</div>
                <div className="text-xs text-emerald-500 flex items-center space-x-1">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block"></span>
                  <span>online</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content View */}
        <main className="flex-1 overflow-y-auto p-8 bg-slate-50">
          
          {successMsg && (
            <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">{successMsg}</span>
              </div>
              <button onClick={() => setSuccessMsg('')} className="text-emerald-400 hover:text-emerald-600 font-bold">✕</button>
            </div>
          )}

          {/* Breadcrumb */}
          <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2 font-medium">
            <span className="hover:text-cyan-600 cursor-pointer" onClick={() => setCurrentView('dashboard')}>Home</span>
            <span>›</span>
            <span className="text-slate-800 capitalize font-bold">{currentView.replace('-', ' ')}</span>
          </div>

          {/* VIEW: DASHBOARD */}
          {currentView === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Employees</div>
                  <div className="text-3xl font-bold text-slate-800 mt-2">{employees.length}</div>
                  <div className="text-xs text-cyan-600 mt-2 font-medium">Prisma DB synchronized</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Departments</div>
                  <div className="text-3xl font-bold text-slate-800 mt-2">5</div>
                  <div className="text-xs text-indigo-600 mt-2 font-medium">Technology, Operations, Finance...</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Projects</div>
                  <div className="text-3xl font-bold text-slate-800 mt-2">{projects.length}</div>
                  <div className="text-xs text-emerald-600 mt-2 font-medium">On schedule</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Payroll Status</div>
                  <div className="text-3xl font-bold text-slate-800 mt-2">Paid</div>
                  <div className="text-xs text-amber-600 mt-2 font-medium">Current cycle complete</div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center py-16">
                <Database className="w-16 h-16 text-cyan-500 mx-auto mb-4 animate-pulse" />
                <h3 className="text-xl font-bold text-slate-800">Anez Enterprise HR Portal</h3>
                <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">Connected with the employee records from your SQLite/Prisma backend schema. Select Employee from the sidebar to inspect records.</p>
                <button onClick={() => setCurrentView('employee-list')} className="mt-6 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-xl shadow-lg shadow-cyan-600/30">
                  View All Employees ({employees.length})
                </button>
              </div>
            </div>
          )}

          {/* VIEW: EMPLOYEE LIST */}
          {currentView === 'employee-list' && (
            <div className="space-y-6">
              
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 flex-1">
                  <input 
                    type="text" 
                    placeholder="Employee Name" 
                    value={searchName}
                    onChange={e => setSearchName(e.target.value)}
                    className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs w-56 focus:outline-none focus:border-cyan-600" 
                  />
                  <input 
                    type="text" 
                    placeholder="Employee ID" 
                    value={searchCode}
                    onChange={e => setSearchCode(e.target.value)}
                    className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs w-44 focus:outline-none focus:border-cyan-600" 
                  />
                  <select 
                    value={searchDesignation}
                    onChange={e => setSearchDesignation(e.target.value)}
                    className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs w-52 focus:outline-none focus:border-cyan-600 text-slate-600"
                  >
                    <option value="">Employee Designation</option>
                    <option value="Systems manager">Systems manager</option>
                    <option value="Senior Developer">Senior Developer</option>
                    <option value="Operations Lead">Operations Lead</option>
                    <option value="Senior Accountant">Senior Accountant</option>
                    <option value="HR Manager">HR Manager</option>
                  </select>
                </div>

                <div className="flex items-center space-x-3">
                  <button className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs rounded-xl flex items-center space-x-2 shadow-sm">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Filters</span>
                  </button>
                  <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-xs rounded-xl flex items-center space-x-2 shadow-md shadow-cyan-600/30"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Employee</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100">
                        <th className="py-4 px-6">Employee ID</th>
                        <th className="py-4 px-6">Name</th>
                        <th className="py-4 px-6">Email</th>
                        <th className="py-4 px-6">Department</th>
                        <th className="py-4 px-6">Designation</th>
                        <th className="py-4 px-6">Mobile No</th>
                        <th className="py-4 px-6">Date Of Joining</th>
                        <th className="py-4 px-6 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                      {filteredEmployees.map((emp) => (
                        <tr key={emp.id} className="hover:bg-slate-50/80 transition">
                          <td className="py-4 px-6 font-mono text-cyan-600 font-bold">{emp.employeeCode}</td>
                          <td className="py-4 px-6 flex items-center space-x-3">
                            <img src={emp.avatar} alt="Avatar" className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                            <span className="font-bold text-slate-800">{emp.firstName} {emp.lastName}</span>
                          </td>
                          <td className="py-4 px-6 text-slate-500">{emp.email}</td>
                          <td className="py-4 px-6 text-slate-600">{emp.department}</td>
                          <td className="py-4 px-6 text-slate-600">{emp.designation}</td>
                          <td className="py-4 px-6 text-slate-500 font-mono">{emp.phone}</td>
                          <td className="py-4 px-6 text-slate-500">{emp.doj}</td>
                          <td className="py-4 px-6">
                            <div className="flex items-center justify-center space-x-2">
                              <button title="View" className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg"><Eye className="w-3.5 h-3.5" /></button>
                              <button title="Edit" className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg"><Edit className="w-3.5 h-3.5" /></button>
                              <button 
                                onClick={() => setEmployees(employees.filter(item => item.id !== emp.id))}
                                title="Delete" 
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 border-t border-slate-100 flex items-center justify-end space-x-2 text-xs font-semibold">
                  <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-500 cursor-pointer">1</span>
                  <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-cyan-600 text-white">2</span>
                  <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 cursor-pointer">3</span>
                  <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 cursor-pointer">4</span>
                  <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 cursor-pointer">→</span>
                </div>
              </div>

            </div>
          )}

          {/* VIEW: DOCUMENTS */}
          {currentView === 'documents' && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Employee Documents Repository</h3>
              <p className="text-sm text-slate-500 mb-6">Manage contracts, identification cards, and onboarding paperwork for backend records.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {employees.slice(0, 3).map((emp, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl flex items-center space-x-3 bg-slate-50">
                    <FileText className="w-8 h-8 text-cyan-600 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-800">{emp.firstName} {emp.lastName} Contract</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {emp.employeeCode} • Verified PDF</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW: ASSETS */}
          {currentView === 'assets' && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Company Assigned Hardware & Assets</h3>
              <div className="space-y-3">
                {employees.slice(0, 4).map((emp, i) => (
                  <div key={i} className="p-4 border border-slate-200 rounded-xl flex items-center justify-between bg-slate-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-700 flex items-center font-bold justify-center text-xs">💻</div>
                      <div>
                        <div className="text-xs font-bold text-slate-800">MacBook Pro M3 Max - Assigned to {emp.firstName} {emp.lastName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Code: {emp.employeeCode} • Serial: AST-98214</div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 font-semibold px-2.5 py-1 rounded-full">Active</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW: SALARY */}
          {currentView === 'salary' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Payroll & Salaries Database</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
                      <th className="py-4 px-6">ID</th>
                      <th className="py-4 px-6">Employee</th>
                      <th className="py-4 px-6">Basic Pay</th>
                      <th className="py-4 px-6">Allowances</th>
                      <th className="py-4 px-6">Net Salary</th>
                      <th className="py-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-medium">
                    {salaries.map((sal) => (
                      <tr key={sal.id} className="hover:bg-slate-50 transition">
                        <td className="py-4 px-6 text-slate-500">{sal.id}</td>
                        <td className="py-4 px-6 font-bold text-slate-800">{sal.employee}</td>
                        <td className="py-4 px-6 text-slate-600">{sal.basic}</td>
                        <td className="py-4 px-6 text-slate-600">{sal.allowance}</td>
                        <td className="py-4 px-6 font-bold text-emerald-600">{sal.net}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${sal.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {sal.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW: PROJECTS */}
          {currentView === 'projects' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Projects Directory</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
                      <th className="py-4 px-6">Project ID</th>
                      <th className="py-4 px-6">Project Name</th>
                      <th className="py-4 px-6">Client</th>
                      <th className="py-4 px-6">Deadline</th>
                      <th className="py-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-medium">
                    {projects.map((proj) => (
                      <tr key={proj.id} className="hover:bg-slate-50 transition">
                        <td className="py-4 px-6 font-mono text-cyan-600">PRJ-0{proj.id}</td>
                        <td className="py-4 px-6 font-bold text-slate-800">{proj.name}</td>
                        <td className="py-4 px-6 text-slate-600">{proj.client}</td>
                        <td className="py-4 px-6 text-slate-500">{proj.deadline}</td>
                        <td className="py-4 px-6">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-100 text-cyan-700">
                            {proj.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* OTHER VIEWS FALLBACK */}
          {['timesheet', 'messages', 'users', 'role'].includes(currentView) && (
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
              <h3 className="text-xl font-bold text-slate-800 capitalize">{currentView} Module</h3>
              <p className="text-slate-400 text-sm mt-2">Module is active and linked with enterprise backend RBAC permissions.</p>
            </div>
          )}

        </main>
      </div>

      {/* Add Employee Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddEmployee} className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-800">Add New Employee</h3>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">First Name</label>
                <input type="text" value={newEmp.firstName} onChange={e => setNewEmp({...newEmp, firstName: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Last Name</label>
                <input type="text" value={newEmp.lastName} onChange={e => setNewEmp({...newEmp, lastName: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
              <input type="email" value={newEmp.email} onChange={e => setNewEmp({...newEmp, email: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Employee Code</label>
                <input type="text" value={newEmp.employeeCode} onChange={e => setNewEmp({...newEmp, employeeCode: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mw-1">Phone Number</label>
                <input type="text" value={newEmp.phone} onChange={e => setNewEmp({...newEmp, phone: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
                <input type="text" value={newEmp.department} onChange={e => setNewEmp({...newEmp, department: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Designation</label>
                <input type="text" value={newEmp.designation} onChange={e => setNewEmp({...newEmp, designation: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs" required />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl">Cancel</button>
              <button type="submit" className="px-5 py-2 bg-cyan-600 text-white font-semibold text-xs rounded-xl shadow-md shadow-cyan-600/30">Save Record</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}