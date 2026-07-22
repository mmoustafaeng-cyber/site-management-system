"use client";

import React, { useState, useEffect } from 'react';
import { ProjectDetailsTabs } from '../../components/ProjectDetailsTabs';

// ======================================================
// 1. واجهات البيانات ونماذج الـ ERP (Interfaces)
// ======================================================

export interface Employee {
  id: string;
  employee_code: string;
  full_name: string;
  job_title: string;
  department: string;
  national_id: string;
  bank_account?: string;
  phone_number?: string;
  email?: string;
  base_salary: number;
  hire_date: string;
  status: 'active' | 'suspended' | 'resigned';
  current_project_id?: string | null;
}

export interface Project {
  id: string;
  project_code: string;
  name: string;
  client_name: string;
  budget: number;
  status: 'planning' | 'active' | 'suspended' | 'completed';
  start_date?: string;
  end_date?: string;
  project_manager_id?: string | null;
}

// ======================================================
// 2. مكون جدول عرض وإدارة الموظفين (EmployeeTable Inline)
// ======================================================
interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (emp: Employee) => void;
  onDelete: (id: string) => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({ employees, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-fadeIn text-right">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead className="bg-slate-50 text-slate-400 font-bold border-b border-gray-100">
            <tr>
              <th className="p-4 lg:p-5">كود الموظف</th>
              <th className="p-4 lg:p-5">الاسم بالكامل</th>
              <th className="p-4 lg:p-5">المسمى الوظيفي</th>
              <th className="p-4 lg:p-5">القسم الفني</th>
              <th className="p-4 lg:p-5">الراتب الأساسي</th>
              <th className="p-4 lg:p-5">موقف العمل</th>
              <th className="p-4 lg:p-5 text-left">العمليات إدارية</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {employees.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-400 font-bold">لا يوجد كوادر مسجلة بالنظام حالياً.</td>
              </tr>
            ) : (
              employees.map(emp => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 lg:p-5 font-mono font-bold text-slate-500">{emp.employee_code}</td>
                  <td className="p-4 lg:p-5 font-black text-slate-800">{emp.full_name}</td>
                  <td className="p-4 lg:p-5 text-slate-600 font-medium">{emp.job_title}</td>
                  <td className="p-4 lg:p-5 text-slate-500">{emp.department}</td>
                  <td className="p-4 lg:p-5 font-bold text-emerald-700">{Number(emp.base_salary).toLocaleString('ar-SA')} ريال</td>
                  <td className="p-4 lg:p-5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      emp.status === 'active' ? 'bg-green-50 text-green-600' : emp.status === 'suspended' ? 'bg-amber-50 text-orange-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {emp.status === 'active' ? 'نشط' : emp.status === 'suspended' ? 'موقوف' : 'مستقيل'}
                    </span>
                  </td>
                  <td className="p-4 lg:p-5 text-left space-x-2 space-x-reverse">
                    <button onClick={() => onEdit(emp)} className="text-blue-600 hover:underline font-bold text-[11px]">تعديل ⚙️</button>
                    <button onClick={() => onDelete(emp.id)} className="text-red-500 hover:underline font-bold text-[11px]">حذف 🗑️</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ======================================================
// 3. مكون كروت وجداول عرض المشاريع (ProjectTable Inline)
// ======================================================
interface ProjectTableProps {
  projects: Project[];
  onEdit: (proj: Project) => void;
  onDelete: (id: string) => void;
  onViewDetails: (proj: Project) => void;
}

const ProjectTable: React.FC<ProjectTableProps> = ({ projects, onEdit, onDelete, onViewDetails }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn text-right">
      {projects.length === 0 ? (
        <div className="col-span-full p-12 text-center text-slate-400 bg-white rounded-3xl border border-gray-100 font-bold text-xs">لا توجد مواقع أو مشاريع مضافة بعد.</div>
      ) : (
        projects.map(proj => (
          <div key={proj.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all">
            <div className="h-16 bg-gradient-to-l from-slate-900 to-slate-800 p-4 flex justify-between items-center">
              <span className="text-[10px] font-bold bg-white/10 text-white px-2.5 py-0.5 rounded-md font-mono">{proj.project_code}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                proj.status === 'active' ? 'bg-green-500/20 text-green-300' : proj.status === 'planning' ? 'bg-blue-500/20 text-blue-300' : 'bg-rose-500/20 text-rose-300'
              }`}>
                {proj.status === 'active' ? 'موقع نشط' : proj.status === 'planning' ? 'قيد التخطيط' : 'معلق'}
              </span>
            </div>
            <div className="p-5 text-center space-y-3 -mt-8 flex-1 flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-sm shadow">🏗️</div>
              <h4 className="font-black text-slate-800 text-xs line-clamp-1">{proj.name}</h4>
              <p className="text-[10px] font-bold text-slate-400 line-clamp-1">العميل المالك: {proj.client_name}</p>
              
              <div className="w-full bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center text-xs font-bold text-emerald-800">
                الميزانية المعتمدة: {Number(proj.budget).toLocaleString('ar-SA')} ريال
              </div>

              <button 
                onClick={() => onViewDetails(proj)} 
                className="w-full py-2.5 bg-blue-50 text-blue-600 font-bold rounded-2xl text-xs hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-1.5 border border-blue-100 mt-2 shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><path d="M2 10h20"></path></svg>
                <span>إدارة البنود 📂</span>
              </button>
            </div>
            <div className="px-5 py-3.5 bg-slate-50 border-t border-gray-100 flex justify-between items-center text-[11px] font-bold">
              <button onClick={() => onEdit(proj)} className="text-blue-600 hover:underline">تعديل الإعدادات ⚙️</button>
              <button onClick={() => onDelete(proj.id)} className="text-rose-600 hover:underline flex items-center gap-1">إزالة الموقع 🗑️</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

// ======================================================
// 4. المكوّن الرئيسي لغلاف التطبيق SPA (RootLayout / DashboardLayout)
// ======================================================

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // تفعيل حالة التحقق من تسجيل الدخول لحماية لوحة الإدارة بالكامل بكلمة سر
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // تعديل الحالة الافتراضية لفتح النظام مباشرة على الموظفين كما رغبت يا هندسة! 👥
  const [currentView, setCurrentView] = useState<'dashboard' | 'employees' | 'projects'>('employees');

  // البيانات الحية للمشروع والكوادر
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // استمارات الإضافة والتعديل الجديدة
  const [showEmpForm, setShowEmpForm] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
  
  const [empForm, setEmpForm] = useState<{
    full_name: string;
    job_title: string;
    department: string;
    national_id: string;
    base_salary: string;
    phone_number: string;
    email: string;
    bank_account: string;
    status: 'active' | 'suspended' | 'resigned';
  }>({
    full_name: '',
    job_title: '',
    department: 'الإدارة الهندسية',
    national_id: '',
    base_salary: '',
    phone_number: '',
    email: '',
    bank_account: '',
    status: 'active'
  });

  const [showProjForm, setShowProjForm] = useState(false);
  const [editingProj, setEditingProj] = useState<Project | null>(null);
  
  const [projForm, setProjForm] = useState<{
    project_code: string;
    name: string;
    client_name: string;
    budget: string;
    status: 'planning' | 'active' | 'suspended' | 'completed';
  }>({
    project_code: '',
    name: '',
    client_name: '',
    budget: '',
    status: 'active'
  });

  const MASTER_PASSWORD = '123456';

  // بذر البيانات وتحميلها من التخزين المحلي لضمان المزامنة والتحقق من الجلسة
  const loadLocalStorageData = () => {
    // التحقق من وجود جلسة دخول نشطة مسبقاً لمنع طلب كلمة السر مراراً وتكراراً
    const savedSession = localStorage.getItem('erp_session');
    setIsLoggedIn(savedSession === 'active_logged_in');

    const emps = localStorage.getItem('employees');
    if (emps) {
      setEmployees(JSON.parse(emps));
    } else {
      const defaultEmployees: Employee[] = [
        {
          id: 'emp-1',
          employee_code: 'BYN-EMP-01',
          full_name: 'المهندس أحمد العتيبي',
          job_title: 'مدير المشاريع التنفيذي',
          department: 'الإدارة الهندسية',
          national_id: '1093384729',
          phone_number: '0501234567',
          base_salary: 18500,
          hire_date: '2023-01-15',
          status: 'active'
        },
        {
          id: 'emp-2',
          employee_code: 'BYN-EMP-02',
          full_name: 'المهندس خالد العبدالله',
          job_title: 'مهندس موقع جودة',
          department: 'إدارة الجودة والموقع',
          national_id: '1082294721',
          phone_number: '0559876543',
          base_salary: 12000,
          hire_date: '2024-03-10',
          status: 'active'
        }
      ];
      localStorage.setItem('employees', JSON.stringify(defaultEmployees));
      setEmployees(defaultEmployees);
    }

    const projs = localStorage.getItem('erp_projects');
    if (projs) {
      setProjects(JSON.parse(projs));
    } else {
      const defaultProjects: Project[] = [
        {
          id: 'proj-1',
          project_code: 'PRJ-MRJN',
          name: 'مشروع برج المرجان السكني',
          client_name: 'شركة المرجان العقارية',
          budget: 15000000,
          status: 'active',
          start_date: '2025-01-01',
          end_date: '2027-06-30'
        },
        {
          id: 'proj-2',
          project_code: 'PRJ-YSMN',
          name: 'مجمع فلل الياسمين الإنشائي',
          client_name: 'أمانة منطقة الرياض',
          budget: 8500000,
          status: 'planning',
          start_date: '2026-08-01',
          end_date: '2028-12-15'
        }
      ];
      localStorage.setItem('erp_projects', JSON.stringify(defaultProjects));
      setProjects(defaultProjects);
    }
  };

  useEffect(() => {
    loadLocalStorageData();
    window.addEventListener('storage', loadLocalStorageData);
    return () => window.removeEventListener('storage', loadLocalStorageData);
  }, []);

  // معالجة محاولة تسجيل الدخول بالنظام بكلمة سر
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === MASTER_PASSWORD) {
      localStorage.setItem('erp_session', 'active_logged_in');
      setIsLoggedIn(true);
      showToastNotification('مرحباً بك في نظام بنيان الإداري 🔓');
    } else {
      alert('الرمز السري خطأ! يرجى إعادة المحاولة.');
    }
  };

  const showToastNotification = (msg: string) => {
    // يمكن هنا عرض إشعار أو تنبيه مبسط
  };

  const handleNumericInput = (value: string, setter: (val: string) => void) => {
    if (/^\d*\.?\d*$/.test(value)) setter(value);
  };

  // إضافة وتعديل كادر موظفين
  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empForm.full_name || !empForm.national_id) return;

    const allEmps: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');

    if (editingEmp) {
      const updated = allEmps.map(emp => emp.id === editingEmp.id ? {
        ...emp,
        full_name: empForm.full_name,
        job_title: empForm.job_title,
        department: empForm.department,
        national_id: empForm.national_id,
        base_salary: Number(empForm.base_salary) || 0,
        phone_number: empForm.phone_number,
        email: empForm.email,
        bank_account: empForm.bank_account,
        status: empForm.status
      } : emp);
      localStorage.setItem('employees', JSON.stringify(updated));
      setEmployees(updated);
      setEditingEmp(null);
    } else {
      const empCode = `BYN-EMP-0${allEmps.length + 1}`;
      const newEmp: Employee = {
        id: 'emp-' + Date.now(),
        employee_code: empCode,
        full_name: empForm.full_name,
        job_title: empForm.job_title,
        department: empForm.department,
        national_id: empForm.national_id,
        phone_number: empForm.phone_number,
        base_salary: Number(empForm.base_salary) || 0,
        hire_date: new Date().toISOString().split('T')[0],
        status: empForm.status
      };

      const updated = [...allEmps, newEmp];
      localStorage.setItem('employees', JSON.stringify(updated));
      setEmployees(updated);
    }

    setEmpForm({ full_name: '', job_title: '', department: 'الإدارة الهندسية', national_id: '', base_salary: '', phone_number: '', email: '', bank_account: '', status: 'active' });
    setShowEmpForm(false);
    window.dispatchEvent(new Event('storage'));
  };

  const handleEditEmployeeTrigger = (emp: Employee) => {
    setEditingEmp(emp);
    setEmpForm({
      full_name: emp.full_name,
      job_title: emp.job_title,
      department: emp.department || 'الإدارة الهندسية',
      national_id: emp.national_id,
      base_salary: String(emp.base_salary),
      phone_number: emp.phone_number || '',
      email: emp.email || '',
      bank_account: emp.bank_account || '',
      status: emp.status
    });
    setShowEmpForm(true);
  };

  const handleDeleteEmployee = (id: string) => {
    if (confirm('هل ترغب بالتأكيد في حذف هذا الموظف من المنشأة؟')) {
      const currentEmps = JSON.parse(localStorage.getItem('employees') || '[]');
      const updated = currentEmps.filter((e: any) => e.id !== id);
      localStorage.setItem('employees', JSON.stringify(updated));
      setEmployees(updated);
      window.dispatchEvent(new Event('storage'));
    }
  };

  // إضافة وتعديل مشاريع ومواقع
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projForm.name || !projForm.project_code) return;

    const allProjs: Project[] = JSON.parse(localStorage.getItem('erp_projects') || '[]');

    if (editingProj) {
      const updated = allProjs.map(p => p.id === editingProj.id ? {
        ...p,
        project_code: projForm.project_code.toUpperCase(),
        name: projForm.name,
        client_name: projForm.client_name,
        budget: Number(projForm.budget) || 0,
        status: projForm.status
      } : p);
      localStorage.setItem('erp_projects', JSON.stringify(updated));
      setProjects(updated);
      setEditingProj(null);
    } else {
      const newProj: Project = {
        id: 'proj-' + Date.now(),
        project_code: projForm.project_code.toUpperCase(),
        name: projForm.name,
        client_name: projForm.client_name,
        budget: Number(projForm.budget) || 0,
        status: projForm.status,
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
      const updated = [...allProjs, newProj];
      localStorage.setItem('erp_projects', JSON.stringify(updated));
      setProjects(updated);
    }

    setProjForm({ project_code: '', name: '', client_name: '', budget: '', status: 'active' });
    setShowProjForm(false);
    window.dispatchEvent(new Event('storage'));
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('هل ترغب بالتأكيد في إزالة هذا المشروع وموقعه بالكامل؟')) {
      const currentProjs = JSON.parse(localStorage.getItem('erp_projects') || '[]');
      const updated = currentProjs.filter((p: any) => p.id !== id);
      localStorage.setItem('erp_projects', JSON.stringify(updated));
      setProjects(updated);
      window.dispatchEvent(new Event('storage'));
    }
  };

  const handleEditProjectTrigger = (proj: Project) => {
    setEditingProj(proj);
    setProjForm({
      project_code: proj.project_code,
      name: proj.name,
      client_name: proj.client_name,
      budget: String(proj.budget),
      status: proj.status
    });
    setShowProjForm(true);
  };

  // حالة انتظار التحميل الأولي للجلسة لتفادي الوميض
  if (isLoggedIn === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // 👇 شاشة الدخول الآمنة بكلمة سر لوحدة الإدارة الفاخرة 👇
  if (!isLoggedIn) {
    return (
      <div dir="rtl" className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
        <form onSubmit={handleLogin} className="w-full max-w-md bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl text-center space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-500 flex items-center justify-center mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white">نظام بنيان ERP المطور</h2>
            <p className="text-xs text-slate-400">يرجى كتابة كلمة السر لفتح البوابات وتفاصيل المواقع</p>
          </div>
          <div className="space-y-3">
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-white text-center text-2xl tracking-widest focus:outline-none focus:border-blue-500"
              placeholder="••••••"
              required
            />
            <p className="text-[10px] text-slate-500">الرمز السري التجريبي للوحة التحكم هو: <span className="text-blue-400 font-bold font-mono">123456</span></p>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/10">فتح لوحة الإدارة</button>
        </form>
      </div>
    );
  }

  return (
    <div dir="rtl" className="flex h-screen overflow-hidden bg-slate-50 text-slate-800">
      
      {/* 1. القائمة الجانبية الفاخرة لنظام بنيان ERP */}
      <aside className="fixed inset-y-0 right-0 z-50 w-64 bg-slate-900 border-l border-slate-800 flex flex-col justify-between transform lg:translate-x-0 lg:static transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none select-none">
        <div>
          <div className="h-20 flex items-center justify-center border-b border-slate-800 bg-slate-950">
            <span className="text-white font-black text-xl bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">بنيان ERP</span>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          
          <nav className="p-4 space-y-1 text-right">
            <button 
              onClick={() => { setCurrentView('dashboard'); setSelectedProject(null); setIsSidebarOpen(false); }} 
              className={`w-full text-right p-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${currentView === 'dashboard' && !selectedProject ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <span>📊 الإحصائيات العامة</span>
            </button>
            <button 
              onClick={() => { setCurrentView('employees'); setSelectedProject(null); setIsSidebarOpen(false); }} 
              className={`w-full text-right p-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${currentView === 'employees' && !selectedProject ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <span>👥 إدارة الكوادر والموظفين</span>
            </button>
            <button 
              onClick={() => { setCurrentView('projects'); setSelectedProject(null); setIsSidebarOpen(false); }} 
              className={`w-full text-right p-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${currentView === 'projects' || selectedProject ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <span>🏗️ إدارة المشاريع والموقع</span>
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/20">
          <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="w-full text-right p-3 text-rose-400 hover:bg-rose-500/10 rounded-xl font-bold text-xs">
            🔐 خروج آمن من النظام
          </button>
        </div>
      </aside>

      {/* 2. مساحة عرض محتويات الصفحات والتبويبات الحية */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* شريط علوي متكامل */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-8 shadow-sm relative z-30 select-none">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-xl">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <div className="flex items-center gap-3 mr-auto">
             <div className="text-right hidden sm:block">
               <h4 className="text-xs font-bold text-slate-900">المهندس أحمد العتيبي</h4>
               <p className="text-[10px] text-slate-400 mt-0.5">مدير النظام التنفيذي</p>
             </div>
             <div className="w-9 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-sm">أ ع</div>
          </div>
        </header>

        {/* عرض محتوى الصفحات الفرعية والتحكم بالـ State-Based View */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            
            {/* أ) إذا تم تحديد مشروع لعرض بنوده */}
            {selectedProject ? (
              <ProjectDetailsTabs project={selectedProject} onBack={() => { setSelectedProject(null); loadLocalStorageData(); }} />
            ) : currentView === 'dashboard' ? (
              
              /* ب) واجهة الإحصائيات والأرقام العامة */
              <div className="space-y-6 text-right animate-fadeIn">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <h2 className="text-xl font-black text-slate-900">🏢 لوحة الإحصائيات العامة والتحليلات الحية</h2>
                  <p className="text-xs text-slate-500 mt-1">مرحباً بك مجدداً في نظام إدارة مواقع المنشآت بنيان ERP.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
                  <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-2">
                    <span className="text-xs font-bold text-slate-400">إجمالي الكوادر والمهندسين</span>
                    <h3 className="text-2xl font-black text-slate-800">{employees.length} موظفين</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-2">
                    <span className="text-xs font-bold text-slate-400">المشاريع والمواقع النشطة</span>
                    <h3 className="text-2xl font-black text-blue-600">{projects.length} مواقع إنشائية</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-2">
                    <span className="text-xs font-bold text-slate-400">إجمالي الميزانيات المعتمدة</span>
                    <h3 className="text-2xl font-black text-emerald-700">{projects.reduce((acc, p) => acc + p.budget, 0).toLocaleString('ar-SA')} ريال</h3>
                  </div>
                </div>

                <div className="p-12 text-center text-slate-400 bg-white rounded-3xl border border-dashed text-xs font-bold">
                  <span>بإمكانك البدء والتنقل الآن لإدارة الموظفين والعهد والمستخلصات بكل سهولة وعرض تفاصيل البنود!</span>
                </div>
              </div>

            ) : currentView === 'employees' ? (
              
              /* جـ) واجهة إدارة الموظفين الحية بالكامل مع CRUD */
              <div className="space-y-6 text-right animate-fadeIn">
                <div className="flex justify-between items-center bg-white p-6 rounded-3xl border shadow-sm">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">👥 إدارة الطواقم والكوادر الفنية</h2>
                    <p className="text-xs text-slate-500 mt-1">عرض وتعيين وتتبع سجلات ورواتب المهندسين بالموقع حياً.</p>
                  </div>
                  <button onClick={() => { setEditingEmp(null); setShowEmpForm(!showEmpForm); }} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/xl" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    <span>{showEmpForm ? 'إغلاق الاستمارة' : 'إضافة موظف جديد'}</span>
                  </button>
                </div>

                {showEmpForm && (
                  <form onSubmit={handleSaveEmployee} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 animate-fadeIn">
                    <h3 className="text-xs font-black text-slate-900">{editingEmp ? '🛠️ تعديل بيانات الكادر الحالي' : '➕ إضافة موظف جديد لسيستم المنشأة'}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input type="text" required placeholder="اسم الموظف بالكامل" value={empForm.full_name} onChange={e => setEmpForm({...empForm, full_name: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                      <input type="text" required placeholder="المسمى الوظيفي" value={empForm.job_title} onChange={e => setEmpForm({...empForm, job_title: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                      <input type="text" required placeholder="رقم الهوية الوطنية / الإقامة" value={empForm.national_id} onChange={e => setEmpForm({...empForm, national_id: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input type="text" required placeholder="الراتب الأساسي (ريال)" value={empForm.base_salary} onChange={e => handleNumericInput(e.target.value, (val) => setEmpForm({...empForm, base_salary: val}))} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50 font-bold" />
                      <input type="text" placeholder="رقم الجوال" value={empForm.phone_number} onChange={e => setEmpForm({...empForm, phone_number: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                      <input type="email" placeholder="البريد الإلكتروني" value={empForm.email} onChange={e => setEmpForm({...empForm, email: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input type="text" placeholder="الحساب البنكي (IBAN)" value={empForm.bank_account} onChange={e => setEmpForm({...empForm, bank_account: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50 col-span-2" />
                      <select value={empForm.status} onChange={e => setEmpForm({...empForm, status: e.target.value as any})} className="border p-2.5 rounded-xl text-xs focus:outline-none bg-slate-50 text-slate-800 font-bold">
                        <option value="active">نشط ومباشر ✅</option>
                        <option value="suspended">موقوف مؤقتاً ⚠️</option>
                        <option value="resigned">مستقيل ❌</option>
                      </select>
                    </div>
                    <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-sm">حفظ وإدراج الكادر 💾</button>
                  </form>
                )}

                <EmployeeTable employees={employees} onEdit={handleEditEmployeeTrigger} onDelete={handleDeleteEmployee} />
              </div>

            ) : (
              
              /* د) واجهة إدارة المشاريع والموقع حياً بالكامل مع CRUD */
              <div className="space-y-6 text-right animate-fadeIn">
                <div className="flex justify-between items-center bg-white p-6 rounded-3xl border shadow-sm">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">🏗️ إدارة مشاريع ومواقع البناء والتشييد</h2>
                    <p className="text-xs text-slate-500 mt-1">متابعة المواقع المفتوحة، الميزانيات، وإدارة بنود العمل التفصيلية لكل موقع.</p>
                  </div>
                  <button onClick={() => { setEditingProj(null); setShowProjForm(!showProjForm); }} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    <span>{showProjForm ? 'إغلاق الاستمارة' : 'إضافة مشروع جديد'}</span>
                  </button>
                </div>

                {showProjForm && (
                  <form onSubmit={handleSaveProject} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 animate-fadeIn">
                    <h3 className="text-xs font-black text-slate-900">{editingProj ? '🛠️ تعديل بيانات الموقع الحالي' : '➕ إضافة موقع إنشائي جديد للشركة'}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <input type="text" required placeholder="كود المشروع (مثال: PRJ-JED)" value={projForm.project_code} onChange={e => setProjForm({...projForm, project_code: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50 font-bold" />
                      <input type="text" required placeholder="اسم المشروع وموقعه" value={projForm.name} onChange={e => setProjForm({...projForm, name: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                      <input type="text" required placeholder="العميل المالك" value={projForm.client_name} onChange={e => setProjForm({...projForm, client_name: e.target.value})} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50" />
                      <input type="text" required placeholder="الميزانية المعتمدة (ريال)" value={projForm.budget} onChange={e => handleNumericInput(e.target.value, (val) => setProjForm({...projForm, budget: val}))} className="border p-2.5 rounded-xl text-xs focus:outline-none text-slate-800 bg-slate-50 font-bold" />
                    </div>
                    <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-sm">حفظ وإدراج المشروع 💾</button>
                  </form>
                )}

                <ProjectTable 
                  projects={projects} 
                  onEdit={handleEditProjectTrigger} 
                  onDelete={handleDeleteProject} 
                  onViewDetails={(proj) => setSelectedProject(proj)} 
                />
              </div>
            )}

          </div>
        </main>

      </div>

      {/* عازل الجوال الداكن الخلفي */}
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 lg:hidden" />}
    </div>
  );
}