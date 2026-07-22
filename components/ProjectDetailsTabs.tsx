import React, { useState, useEffect } from 'react';

// ======================================================
// 1. واجهات البيانات ونماذج الـ ERP (Interfaces)
// ======================================================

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
  employees?: { full_name: string } | null;
}

export interface Employee {
  id: string;
  employee_code: string;
  full_name: string;
  job_title: string;
  department: string;
  national_id: string;
  base_salary: number;
  hire_date: string;
  status: 'active' | 'suspended' | 'resigned';
  current_project_id?: string | null;
}

export interface ProjectCertificate {
  id: string;
  project_id: string;
  certificate_number: string;
  type: 'labor' | 'materials' | 'subcontractor';
  date_from: string;
  date_to: string;
  status: 'under_signing' | 'uploaded_to_platform' | 'approved_achievement' | 'disbursement_order' | 'payment_order' | 'under_transfer' | 'transferred';
  amount_before_tax: number;
  tax_amount: number;
  total_amount: number;
}

export interface ProjectLetter {
  id: string;
  project_id: string;
  letter_name: string;
  letter_number: string;
  letter_type: 'outgoing' | 'incoming';
  pdf_url: string;
}

export interface ProjectInvoice {
  id: string;
  project_id: string;
  invoice_number: string;
  amount: number;
  file_url: string;
}

export interface ProjectAdvance {
  id: string;
  project_id: string;
  employee_id: string;
  amount: number;
  advance_date: string;
  purpose: string;
  status: 'open' | 'settled';
  employee_name?: string;
}

export interface ProjectExpense {
  id: string;
  project_id: string;
  employee_id: string;
  advance_id?: string | null;
  expense_number?: string | null;
  amount: number;
  description: string;
  file_url?: string | null;
  expense_date: string;
  employee_name?: string;
}

export interface Subcontractor {
  id: string;
  name: string;
  commercial_register?: string | null;
  phone_number?: string | null;
  email?: string | null;
}

export interface SubcontractorContract {
  id: string;
  project_id: string;
  subcontractor_id: string;
  contract_number: string;
  total_amount: number;
  scope_of_work?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  subcontractor_name?: string;
  created_at: string; // تم إضافة الخاصية هنا لحل مشكلة التجميع نهائياً في الواجهة
}

// ======================================================
// 2. مكوّنات أيقونات SVG المشتركة والآمنة
// ======================================================

const IconUser = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconDollar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const IconTrash = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const IconPlus = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconDownload = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const IconFileText = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const IconSubcontractor = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M9 21v-2a4 4 0 0 0-4-4H3a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconBell = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

// ======================================================
// 3. التبويبات الستة الحقيقية والتفاعلية (Interactive Tabs)
// ======================================================

// --- 👷 التبويب 1: فريق العمل والموظفين المعينين في الموقع ---
interface TabTeamProps {
  project: Project;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  setConfirmModal: (modal: any) => void;
}
const ProjectTeamTab: React.FC<TabTeamProps> = ({ project, showToast, setConfirmModal }) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [assigned, setAssigned] = useState<Employee[]>([]);
  const [selectedId, setSelectedId] = useState('');

  const loadData = () => {
    const allEmps: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
    setEmployees(allEmps.filter(e => e.current_project_id !== project.id));
    setAssigned(allEmps.filter(e => e.current_project_id === project.id));
  };

  useEffect(() => {
    loadData();
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, [project.id]);

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;

    const allEmps: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
    const updated = allEmps.map(emp => {
      if (emp.id === selectedId) {
        return { ...emp, current_project_id: project.id };
      }
      return emp;
    });

    localStorage.setItem('employees', JSON.stringify(updated));
    showToast('تم تعيين الكادر بنجاح بالموقع 👷', 'success');
    setSelectedId('');
    loadData();
  };

  const handleRemove = (empId: string) => {
    setConfirmModal({
      message: 'هل ترغب بالتأكيد في سحب هذا الكادر من الموقع؟',
      onConfirm: () => {
        const allEmps: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
        const updated = allEmps.map(emp => {
          if (emp.id === empId) {
            return { ...emp, current_project_id: null };
          }
          return emp;
        });

        localStorage.setItem('employees', JSON.stringify(updated));
        showToast('تم سحب الموظف من الموقع بنجاح', 'success');
        setConfirmModal(null);
        loadData();
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAssign} className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-2xl border border-gray-100 items-end shadow-sm text-right">
        <div className="flex-1 w-full text-right">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">ضم كادر جديد لطاقم هذا الموقع</label>
          <select 
            value={selectedId} 
            onChange={e => setSelectedId(e.target.value)} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800"
          >
            <option value="">-- اختر موظفاً من قائمة موظفي الشركة --</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.full_name} | {emp.job_title}</option>
            ))}
          </select>
        </div>
        <button 
          type="submit" 
          disabled={!selectedId} 
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-all disabled:opacity-50"
        >
          ضم للموقع
        </button>
      </form>

      {assigned.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">
          <IconUser className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p>لا يوجد كوادر فنية أو مهندسين معينين في هذا الموقع حالياً.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assigned.map(emp => (
            <div key={emp.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all">
              <div className="h-14 bg-gradient-to-l from-slate-900 to-slate-800 p-4">
                <span className="text-[9px] font-bold bg-white/10 text-white px-2 py-0.5 rounded">{emp.employee_code}</span>
              </div>
              <div className="p-5 text-center space-y-3 -mt-6 flex-1 flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md">{emp.full_name.charAt(0)}</div>
                <div>
                  <h4 className="font-black text-slate-800 text-xs">{emp.full_name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{emp.job_title} | {emp.department}</p>
                </div>
              </div>
              <div className="px-4 py-2 bg-slate-50 border-t flex justify-end">
                <button type="button" onClick={() => handleRemove(emp.id)} className="text-rose-600 hover:text-rose-900 font-bold text-[10px] flex items-center gap-1">
                  <IconTrash className="w-3.5 h-3.5" />
                  <span>سحب من الموقع</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- 💰 التبويب 2: العُهد والمصاريف النثرية للمهندسين بالموقع ---
interface TabAdvancesProps {
  project: Project;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}
const ProjectAdvancesTab: React.FC<TabAdvancesProps> = ({ project, showToast }) => {
  const [advances, setAdvances] = useState<ProjectAdvance[]>([]);
  const [expenses, setExpenses] = useState<ProjectExpense[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [advForm, setAdvForm] = useState({ employee_id: '', amount: '', purpose: '', date: new Date().toISOString().split('T')[0] });
  const [expForm, setExpForm] = useState({ employee_id: '', advance_id: '', expense_number: '', amount: '', description: '', date: new Date().toISOString().split('T')[0] });

  const loadData = () => {
    const allEmps: Employee[] = JSON.parse(localStorage.getItem('employees') || '[]');
    const allAdvs: ProjectAdvance[] = JSON.parse(localStorage.getItem('erp_advances') || '[]');
    const allExps: ProjectExpense[] = JSON.parse(localStorage.getItem('erp_expenses') || '[]');

    setEmployees(allEmps.filter(e => e.current_project_id === project.id));
    setAdvances(allAdvs.filter(a => a.project_id === project.id).map(a => ({
      ...a,
      employee_name: allEmps.find(e => e.id === a.employee_id)?.full_name || 'موظف مجهول'
    })));
    setExpenses(allExps.filter(e => e.project_id === project.id).map(e => ({
      ...e,
      employee_name: allEmps.find(emp => emp.id === e.employee_id)?.full_name || 'موظف مجهول'
    })));
  };

  useEffect(() => { loadData(); }, [project.id]);

  const handleCreateAdvance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advForm.employee_id || !advForm.amount) return;

    const allAdvs = JSON.parse(localStorage.getItem('erp_advances') || '[]');
    const newAdv: ProjectAdvance = {
      id: 'adv-' + Date.now(),
      project_id: project.id,
      employee_id: advForm.employee_id,
      amount: Number(advForm.amount) || 0,
      advance_date: advForm.date,
      purpose: advForm.purpose,
      status: 'open'
    };

    localStorage.setItem('erp_advances', JSON.stringify([...allAdvs, newAdv]));
    showToast('تم تسجيل وصرف العُهدة بنجاح 💵', 'success');
    setAdvForm({ employee_id: '', amount: '', purpose: '', date: new Date().toISOString().split('T')[0] });
    loadData();
  };

  const handleToggleStatus = (id: string, current: 'open' | 'settled') => {
    const allAdvs = JSON.parse(localStorage.getItem('erp_advances') || '[]');
    const updated = allAdvs.map((a: any) => a.id === id ? { ...a, status: current === 'open' ? 'settled' : 'open' } : a);
    localStorage.setItem('erp_advances', JSON.stringify(updated));
    showToast('تم تحديث حالة تسوية العهدة المالية بنجاح');
    loadData();
  };

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expForm.employee_id || !expForm.amount) return;

    const allExps = JSON.parse(localStorage.getItem('erp_expenses') || '[]');
    const newExp: ProjectExpense = {
      id: 'exp-' + Date.now(),
      project_id: project.id,
      employee_id: expForm.employee_id,
      advance_id: expForm.advance_id || null,
      expense_number: expForm.expense_number,
      amount: Number(expForm.amount) || 0,
      description: expForm.description,
      expense_date: expForm.date
    };

    localStorage.setItem('erp_expenses', JSON.stringify([...allExps, newExp]));
    showToast('تم تسجيل وإثبات المصروف النثري بنجاح 🧾', 'success');
    setExpForm({ employee_id: '', advance_id: '', expense_number: '', amount: '', description: '', date: new Date().toISOString().split('T')[0] });
    loadData();
  };

  return (
    <div className="space-y-8 text-right">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* صرف عهدة جديدة */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconDollar className="w-4 h-4 text-emerald-500" />
            <span>صرف عُهدة مالية جديدة لمهندس الموقع</span>
          </h3>
          <form onSubmit={handleCreateAdvance} className="space-y-3">
            <select required value={advForm.employee_id} onChange={e => setAdvForm({ ...advForm, employee_id: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800">
              <option value="">-- اختر المهندس المستلم --</option>
              {employees.map(e => <option key={e.id} value={e.id}>{e.full_name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input type="text" required placeholder="المبلغ (ريال)" value={advForm.amount} onChange={e => setAdvForm({ ...advForm, amount: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 font-bold focus:outline-none text-slate-800" />
              <input type="date" required value={advForm.date} onChange={e => setAdvForm({ ...advForm, date: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            </div>
            <input type="text" required placeholder="بيان الغرض من العهدة بالتفصيل" value={advForm.purpose} onChange={e => setAdvForm({ ...advForm, purpose: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors">صرف العهدة كاش 💵</button>
          </form>
        </div>

        {/* تسجيل مصروف نثري */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconFileText className="w-4 h-4 text-blue-500" />
            <span>تسجيل مصروف وتنزيله من عهدة المهندس</span>
          </h3>
          <form onSubmit={handleCreateExpense} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <select required value={expForm.employee_id} onChange={e => setExpForm({ ...expForm, employee_id: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800">
                <option value="">-- المهندس الصارف --</option>
                {employees.map(e => <option key={e.id} value={e.id}>{e.full_name}</option>)}
              </select>
              <select value={expForm.advance_id} onChange={e => setExpForm({ ...expForm, advance_id: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800">
                <option value="">خصماً من عُهدة؟ (اختياري)</option>
                {advances.filter(a => a.status === 'open').map(adv => (
                  <option key={adv.id} value={adv.id}>{adv.employee_name} ({adv.amount} ريال)</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input type="text" placeholder="رقم الفاتورة" value={expForm.expense_number} onChange={e => setExpForm({ ...expForm, expense_number: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
              <input type="text" required placeholder="المبلغ (ريال)" value={expForm.amount} onChange={e => setExpForm({ ...expForm, amount: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 font-bold focus:outline-none text-slate-800" />
              <input type="date" required value={expForm.date} onChange={e => setExpForm({ ...expForm, date: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            </div>
            <input type="text" required placeholder="بيان الشراء والصرف بالتفصيل" value={expForm.description} onChange={e => setExpForm({ ...expForm, description: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors">إثبات وتسجيل المصروف 🧾</button>
          </form>
        </div>

      </div>

      {/* سجل العهد */}
      <div className="space-y-4">
        <h4 className="font-black text-slate-800 text-xs">📊 سجل ميزانيات العُهد المالية وموقف الصرف</h4>
        {advances.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border text-xs">لا توجد عُهد مسجلة بعد لهذا الموقع.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {advances.map(a => (
              <div key={a.id} className="bg-white p-5 rounded-2xl border shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-slate-400">عهدة موقع</span>
                  <button onClick={() => handleToggleStatus(a.id, a.status)} className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${a.status === 'open' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-green-50 text-green-600 border border-green-100'}`}>
                    {a.status === 'open' ? 'مفتوحة 🔓' : 'مسواة بالكامل 🔒'}
                  </button>
                </div>
                <h4 className="text-base font-black text-slate-900">{Number(a.amount).toLocaleString('ar-SA')} ريال</h4>
                <div className="pt-2 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>المستلم: {a.employee_name}</span>
                  <span>🗓️ {a.advance_date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* سجل المصاريف */}
      <div className="space-y-4">
        <h4 className="font-black text-slate-800 text-xs">📋 سجل الفواتير والمصاريف النثرية المرفوعة</h4>
        {expenses.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border text-xs">لا توجد مصاريف نثرية مسجلة بعد.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expenses.map(e => (
              <div key={e.id} className="bg-white p-5 rounded-2xl border shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>فاتورة رقم: {e.expense_number || 'بدون رقم'}</span>
                  <span>🗓️ {e.expense_date}</span>
                </div>
                <h4 className="text-base font-black text-red-600">{Number(e.amount).toLocaleString('ar-SA')} ريال</h4>
                <p className="text-xs text-slate-700 font-medium line-clamp-2 leading-relaxed">{e.description}</p>
                <div className="pt-2 border-t text-[10px] font-bold text-slate-400 text-left">
                  <span>الصارف: {e.employee_name}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- 🏗️ التبويب 3: إدارة مقاولي الباطن وعقودهم الإنشائية ---
interface TabSubcontractorsProps {
  project: Project;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}
const ProjectSubcontractorsTab: React.FC<TabSubcontractorsProps> = ({ project, showToast }) => {
  const [subcontractors, setSubcontractors] = useState<Subcontractor[]>([]);
  const [contracts, setContracts] = useState<SubcontractorContract[]>([]);

  const [scForm, setScForm] = useState({ name: '', commercial_register: '', phone_number: '', email: '' });
  const [contractForm, setContractForm] = useState({ subcontractor_id: '', contract_number: '', total_amount: '', scope_of_work: '', start_date: '', end_date: '' });

  const loadData = () => {
    const scs = JSON.parse(localStorage.getItem('erp_subcontractors') || '[]');
    const cons = JSON.parse(localStorage.getItem('erp_subcontractor_contracts') || '[]');
    setSubcontractors(scs);
    setContracts(cons.filter((c: any) => c.project_id === project.id).map((c: any) => ({
      ...c,
      subcontractor_name: scs.find((s: any) => s.id === c.subcontractor_id)?.name || 'مقاول مجهول'
    })));
  };

  useEffect(() => { loadData(); }, [project.id]);

  const handleCreateSc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scForm.name) return;
    try {
      const scs = JSON.parse(localStorage.getItem('erp_subcontractors') || '[]');
      const newSc: Subcontractor = { id: 'sc-' + Date.now(), ...scForm };
      localStorage.setItem('erp_subcontractors', JSON.stringify([...scs, newSc]));
      showToast('تم تسجيل شركة مقاول الباطن بنجاح 🏗️', 'success');
      setScForm({ name: '', commercial_register: '', phone_number: '', email: '' });
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  const handleCreateContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contractForm.subcontractor_id || !contractForm.total_amount) return;
    try {
      const cons = JSON.parse(localStorage.getItem('erp_subcontractor_contracts') || '[]');
      const newContract: SubcontractorContract = {
        id: 'con-' + Date.now(),
        project_id: project.id,
        subcontractor_id: contractForm.subcontractor_id,
        contract_number: contractForm.contract_number,
        total_amount: Number(contractForm.total_amount) || 0,
        scope_of_work: contractForm.scope_of_work,
        start_date: contractForm.start_date,
        end_date: contractForm.end_date,
        created_at: new Date().toISOString() // تم توفير الحقل المطلوب لمطابقة الواجهة والنوع تماماً
      };
      localStorage.setItem('erp_subcontractor_contracts', JSON.stringify([...cons, newContract]));
      showToast('تم توثيق واعتماد العقد بنجاح 📜', 'success');
      setContractForm({ subcontractor_id: '', contract_number: '', total_amount: '', scope_of_work: '', start_date: '', end_date: '' });
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  return (
    <div className="space-y-8 text-right">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* تسجيل مقاول باطن جديد */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconSubcontractor className="w-4 h-4 text-indigo-500" />
            <span>تسجيل شركة مقاول باطن جديدة بالسيستم</span>
          </h3>
          <form onSubmit={handleCreateSc} className="space-y-3">
            <input type="text" required placeholder="اسم الشركة المقاولة" value={scForm.name} onChange={e => setScForm({ ...scForm, name: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="السجل التجاري" value={scForm.commercial_register || ''} onChange={e => setScForm({ ...scForm, commercial_register: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
              <input type="text" placeholder="رقم الهاتف" value={scForm.phone_number || ''} onChange={e => setScForm({ ...scForm, phone_number: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            </div>
            <input type="email" placeholder="البريد الإلكتروني للشركة" value={scForm.email || ''} onChange={e => setScForm({ ...scForm, email: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition-colors">تسجيل المقاول في السيستم 🏗️</button>
          </form>
        </div>

        {/* إبرام وتوقيع عقد عمل مقاول باطن بالموقع */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconFileText className="w-4 h-4 text-blue-500" />
            <span>توثيق وإبرام عقد عمل لمقاول باطن بالموقع</span>
          </h3>
          <form onSubmit={handleCreateContract} className="space-y-3">
            <select required value={contractForm.subcontractor_id} onChange={e => setContractForm({ ...contractForm, subcontractor_id: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800">
              <option value="">-- اختر الشركة المقاولة من السجلات --</option>
              {subcontractors.map(sc => <option key={sc.id} value={sc.id}>{sc.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input type="text" required placeholder="رقم العقد" value={contractForm.contract_number} onChange={e => setContractForm({ ...contractForm, contract_number: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
              <input type="text" required placeholder="قيمة العقد الإجمالية (ريال)" value={contractForm.total_amount} onChange={e => setContractForm({ ...contractForm, total_amount: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 font-bold focus:outline-none text-slate-800" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={contractForm.start_date || ''} onChange={e => setContractForm({ ...contractForm, start_date: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
              <input type="date" value={contractForm.end_date || ''} onChange={e => setContractForm({ ...contractForm, end_date: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            </div>
            <input type="text" placeholder="نطاق ومواصفات العمل بالتفصيل" value={contractForm.scope_of_work || ''} onChange={e => setContractForm({ ...contractForm, scope_of_work: e.target.value })} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors">اعتماد وتوثيق العقد رسمياً 📜</button>
          </form>
        </div>

      </div>

      <div className="space-y-4">
        <h4 className="font-black text-slate-800 text-xs">🏗️ عقود مقاولي الباطن المعتمدة بموقع المشروع</h4>
        {contracts.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border text-xs">لا توجد عقود مبرمة في هذا الموقع بعد.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {contracts.map(c => (
              <div key={c.id} className="bg-white p-5 rounded-2xl border shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>عقد رقم: {c.contract_number}</span>
                  <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-black text-[9px]">عقد باطن</span>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-800">{c.subcontractor_name}</p>
                  <h4 className="text-base font-black text-emerald-700 mt-1">{Number(c.total_amount).toLocaleString('ar-SA')} ريال</h4>
                </div>
                <p className="text-xs text-slate-500 font-medium bg-slate-50 p-2.5 rounded-lg border leading-relaxed">{c.scope_of_work || 'لم يحدد نطاق عمل بالتفصيل'}</p>
                <div className="pt-2 border-t flex justify-between text-[10px] font-bold text-slate-400">
                  <span>من: {c.start_date || '—'}</span>
                  <span>إلى: {c.end_date || '—'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- 📄 التبويب 4: المستخلصات والضرائب والـ VAT حياً ---
interface TabCertificatesProps {
  project: Project;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  setConfirmModal: (modal: any) => void;
  getStatusColor: (status: string) => string;
}
const ProjectCertificatesTab: React.FC<TabCertificatesProps> = ({ project, showToast, setConfirmModal, getStatusColor }) => {
  const [certs, setCerts] = useState<ProjectCertificate[]>([]);
  const [form, setForm] = useState({ number: '', type: 'labor' as any, from: '', to: '', status: 'under_signing' as any, before_tax: '' });

  const loadData = () => {
    const localCerts = JSON.parse(localStorage.getItem('erp_certificates') || '[]');
    setCerts(localCerts.filter((c: any) => c.project_id === project.id));
  };

  useEffect(() => { loadData(); }, [project.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.number || !form.before_tax) return;
    try {
      const localCerts = JSON.parse(localStorage.getItem('erp_certificates') || '[]');
      const beforeTax = Number(form.before_tax) || 0;
      const tax = beforeTax * 0.15;
      const total = beforeTax * 1.15;

      const newCert: ProjectCertificate = {
        id: 'cert-' + Date.now(),
        project_id: project.id,
        certificate_number: form.number,
        type: form.type,
        date_from: form.from,
        date_to: form.to,
        status: form.status,
        amount_before_tax: beforeTax,
        tax_amount: tax,
        total_amount: total
      };

      localStorage.setItem('erp_certificates', JSON.stringify([...localCerts, newCert]));
      showToast('تم تسجيل وإدراج المستخلص المالي بنجاح 📄', 'success');
      setForm({ number: '', type: 'labor', from: '', to: '', status: 'under_signing', before_tax: '' });
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  const handleStatusChange = (id: string, newStatus: any) => {
    try {
      const localCerts = JSON.parse(localStorage.getItem('erp_certificates') || '[]');
      const updated = localCerts.map((c: any) => c.id === id ? { ...c, status: newStatus } : c);
      localStorage.setItem('erp_certificates', JSON.stringify(updated));
      showToast('تم تحديث حالة المستخلص');
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  const handleDelete = (id: string) => {
    setConfirmModal({
      message: 'هل ترغب بالتأكيد في حذف هذا المستخلص المالي بالكامل من السجلات؟',
      onConfirm: async () => {
        try {
          const localCerts = JSON.parse(localStorage.getItem('erp_certificates') || '[]');
          localStorage.setItem('erp_certificates', JSON.stringify(localCerts.filter((c: any) => c.id !== id)));
          showToast('تم حذف المستخلص المالي بنجاح');
          loadData();
        } catch (err: any) { showToast(err.message, 'error'); }
        setConfirmModal(null);
      }
    });
  };

  return (
    <div className="space-y-6 text-right">
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">رقم المستخلص</label>
            <input type="text" required placeholder="مثال: مستخلص 1" value={form.number} onChange={e => setForm({...form, number: e.target.value})} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">النوع</label>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value as any})} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800">
              <option value="labor">👷 عمالة وموقع</option>
              <option value="materials">📦 مواد وموردين</option>
              <option value="subcontractor">🏗️ مقاول باطن</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">قبل الضريبة (ريال)</label>
            <input type="text" required placeholder="0.00" value={form.before_tax} onChange={e => setForm({...form, before_tax: e.target.value})} className="w-full border p-2.5 rounded-xl text-xs font-bold bg-slate-50 focus:outline-none text-slate-800" />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">تاريخ البدء</label>
            <input type="date" required value={form.from} onChange={e => setForm({...form, from: e.target.value})} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">تاريخ النهاية</label>
            <input type="date" required value={form.to} onChange={e => setForm({...form, to: e.target.value})} className="w-full border p-2.5 rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
          </div>
        </div>

        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-xs font-bold text-slate-600 space-y-1 md:space-y-0 md:space-x-4 md:flex items-center">
            <span>💵 الأساسي: <strong>{Number(form.before_tax || 0).toLocaleString('ar-SA')} ريال</strong></span>
            <span className="hidden md:inline text-blue-200">|</span>
            <span className="text-orange-600">🏷️ الضريبة (15%): <strong>{(Number(form.before_tax || 0) * 0.15).toLocaleString('ar-SA')} ريال</strong></span>
            <span className="hidden md:inline text-blue-200">|</span>
            <span className="text-emerald-700">🔗 الإجمالي شامل: <strong>{(Number(form.before_tax || 0) * 1.15).toLocaleString('ar-SA')} ريال</strong></span>
          </div>
          <button type="submit" className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm">
            <IconPlus className="w-4 h-4" />
            <span>حفظ وإدراج المستخلص</span>
          </button>
        </div>
      </form>

      {certs.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">لا توجد مستخلصات مالية مسجلة بعد.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map(c => (
            <div key={c.id} className="bg-white rounded-2xl border shadow-sm p-5 space-y-4 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-xs font-bold text-slate-400">مستخلص: {c.certificate_number}</span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-0.5 rounded-full text-[10px] font-bold">{c.type === 'labor' ? '👷 عمالة' : c.type === 'materials' ? '📦 مواد' : '🏗️ باطن'}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border space-y-2 text-xs">
                  <div className="flex justify-between font-bold text-slate-500"><span>قبل الضريبة:</span><span className="text-slate-800">{Number(c.amount_before_tax).toLocaleString('ar-SA')} ريال</span></div>
                  <div className="flex justify-between font-bold text-slate-500"><span>الضريبة (15%):</span><span className="text-orange-600">{Number(c.tax_amount).toLocaleString('ar-SA')} ريال</span></div>
                  <div className="flex justify-between font-black border-t pt-2 mt-1 bg-emerald-50/50 p-2 rounded text-emerald-800"><span>الإجمالي شامل:</span><span>{Number(c.total_amount).toLocaleString('ar-SA')} ريال</span></div>
                </div>
                <select value={c.status} onChange={(e) => handleStatusChange(c.id, e.target.value)} className={`w-full px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none ${getStatusColor(c.status)}`}>
                  <option value="under_signing">✍️ في التوقيع</option>
                  <option value="uploaded_to_platform">🌐 المنصة</option>
                  <option value="approved_achievement">📜 اعتماد إنجاز</option>
                  <option value="disbursement_order">🧾 الصرف</option>
                  <option value="payment_order">💵 الدفع</option>
                  <option value="under_transfer">🔄 في التحويل</option>
                  <option value="transferred">✅ تم التحويل</option>
                </select>
              </div>
              <div className="pt-3.5 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                <span>🗓️ {c.date_from} إلى {c.date_to}</span>
                <button type="button" onClick={() => handleDelete(c.id)} className="text-rose-500 hover:underline text-xs font-bold">حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- ✉️ التبويب 5: الخطابات الصادرة والواردة ---
interface TabLettersProps {
  project: Project;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}
const ProjectLettersTab: React.FC<TabLettersProps> = ({ project, showToast }) => {
  const [letters, setLetters] = useState<ProjectLetter[]>([]);
  const [form, setForm] = useState({ name: '', number: '', type: 'outgoing' as any, url: '' });

  const loadData = () => {
    const localLetters = JSON.parse(localStorage.getItem('erp_letters') || '[]');
    setLetters(localLetters.filter((l: any) => l.project_id === project.id));
  };

  useEffect(() => { loadData(); }, [project.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.number) return;
    try {
      const localLetters = JSON.parse(localStorage.getItem('erp_letters') || '[]');
      const newLetter: ProjectLetter = {
        id: 'letter-' + Date.now(),
        project_id: project.id,
        letter_name: form.name,
        letter_number: form.number,
        letter_type: form.type,
        pdf_url: form.url
      };
      localStorage.setItem('erp_letters', JSON.stringify([...localLetters, newLetter]));
      showToast('تم تسجيل وتوثيق المعاملة بنجاح ✉️', 'success');
      setForm({ name: '', number: '', type: 'outgoing', url: '' });
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  const handleDelete = (id: string) => {
    try {
      const localLetters = JSON.parse(localStorage.getItem('erp_letters') || '[]');
      localStorage.setItem('erp_letters', JSON.stringify(localLetters.filter((l: any) => l.id !== id)));
      showToast('تم حذف الخطاب من الأرشيف بنجاح');
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  return (
    <div className="space-y-6 text-right">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 bg-white p-5 rounded-2xl border shadow-sm items-end">
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">موضوع ومسمى الخطاب</label>
          <input type="text" required placeholder="مثال: إذن مباشرة صب" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">رقم الصادر / الوارد المرجعي</label>
          <input type="text" required placeholder="مثال: BYN-1004" value={form.number} onChange={e => setForm({...form, number: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">اتجاه المعاملة</label>
          <select value={form.type} onChange={e => setForm({...form, type: e.target.value as any})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800 font-bold">
            <option value="outgoing">صادر للمالك ↗️</option>
            <option value="incoming">وارد للموقع ↘️</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">ملف PDF المرفق (اختياري)</label>
          <input type="text" placeholder="رابط الملف" value={form.url} onChange={e => setForm({...form, url: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 w-full">
          <IconPlus className="w-4 h-4" />
          <span>تسجيل المعاملة</span>
        </button>
      </form>

      <div className="space-y-4">
        <h4 className="font-black text-slate-800 text-xs">✉️ الأرشيف التاريخي للخطابات الصادرة والواردة بالموقع</h4>
        {letters.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border text-xs">لا توجد مخاطبات مسجلة بعد.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {letters.map(l => (
              <div key={l.id} className="bg-white p-5 rounded-2xl border shadow-sm space-y-3 flex flex-col justify-between hover:shadow-md transition-all">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>الرقم المرجعي: {l.letter_number}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold text-[9px] ${l.letter_type === 'outgoing' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                    {l.letter_type === 'outgoing' ? 'صادر ↗️' : 'وارد ↘️'}
                  </span>
                </div>
                <h4 className="text-xs font-black text-slate-800 leading-relaxed">{l.letter_name}</h4>
                <div className="pt-3 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                  {l.pdf_url ? (
                    <a href={l.pdf_url} target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline flex items-center gap-1 text-[11px]">
                      <IconDownload className="w-3.5 h-3.5" />
                      <span>تحميل مستند الـ PDF</span>
                    </a>
                  ) : <span className="text-slate-300">لا يوجد مستند مرفق</span>}
                  <button onClick={() => handleDelete(l.id)} className="text-red-500 hover:underline">إلغاء المعاملة</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- 📦 التبويب 6: فواتير الموقع الإجمالية ---
interface TabInvoicesProps {
  project: Project;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}
const ProjectInvoicesTab: React.FC<TabInvoicesProps> = ({ project, showToast }) => {
  const [invoices, setInvoices] = useState<ProjectInvoice[]>([]);
  const [form, setForm] = useState({ number: '', amount: '', url: '' });

  const loadData = () => {
    const localInvs = JSON.parse(localStorage.getItem('erp_invoices') || '[]');
    setInvoices(localInvs.filter((i: any) => i.project_id === project.id));
  };

  useEffect(() => { loadData(); }, [project.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.number || !form.amount) return;
    try {
      const localInvs = JSON.parse(localStorage.getItem('erp_invoices') || '[]');
      const newInv: ProjectInvoice = {
        id: 'inv-' + Date.now(),
        project_id: project.id,
        invoice_number: form.number,
        amount: Number(form.amount) || 0,
        file_url: form.url
      };
      localStorage.setItem('erp_invoices', JSON.stringify([...localInvs, newInv]));
      showToast('تم تسجيل الفاتورة بنجاح 📦', 'success');
      setForm({ number: '', amount: '', url: '' });
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  const handleDelete = (id: string) => {
    try {
      const localInvs = JSON.parse(localStorage.getItem('erp_invoices') || '[]');
      localStorage.setItem('erp_invoices', JSON.stringify(localInvs.filter((i: any) => i.id !== id)));
      showToast('تم إلغاء وحذف الفاتورة بنجاح');
      loadData();
    } catch (err: any) { showToast(err.message, 'error'); }
  };

  return (
    <div className="space-y-6 text-right">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-white p-5 rounded-2xl border shadow-sm items-end">
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">رقم الفاتورة</label>
          <input type="text" required placeholder="مثال: FT-8801" value={form.number} onChange={e => setForm({...form, number: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">المبلغ الإجمالي للفاتورة (ريال)</label>
          <input type="text" required placeholder="0.00" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 font-bold focus:outline-none text-slate-800" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">رابط مستند الفاتورة (اختياري)</label>
          <input type="text" placeholder="رابط الصورة أو PDF" value={form.url} onChange={e => setForm({...form, url: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none text-slate-800" />
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 w-full">
          <IconPlus className="w-4 h-4" />
          <span>تسجيل فاتورة جديدة</span>
        </button>
      </form>

      <div className="space-y-4">
        <h4 className="font-black text-slate-800 text-xs">📦 سجل فواتير المشتريات الإجمالية لموقع المشروع</h4>
        {invoices.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border text-xs">لا توجد فواتير إجمالية مسجلة لهذا الموقع بعد.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {invoices.map(i => (
              <div key={i.id} className="bg-white p-5 rounded-2xl border shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>فاتورة توريد: {i.invoice_number}</span>
                  <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-bold text-[9px] border">مشتريات موقع</span>
                </div>
                <h4 className="text-base font-black text-emerald-700">{Number(i.amount).toLocaleString('ar-SA')} ريال</h4>
                <div className="pt-3 border-t flex justify-between items-center text-xs font-bold text-slate-400">
                  {i.file_url ? (
                    <a href={i.file_url} target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline flex items-center gap-1">
                      <IconDownload className="w-3.5 h-3.5" />
                      <span>عرض الفاتورة</span>
                    </a>
                  ) : <span className="text-slate-300">بدون مستند مرفق</span>}
                  <button onClick={() => handleDelete(i.id)} className="text-red-500 hover:underline text-xs font-bold">إلغاء الفاتورة</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ======================================================
// 4. تصدير المكوّن الموجه الأب والمسيطر الرئيسي (Coordinator)
// ======================================================

interface ProjectDetailsTabsProps {
  project: Project;
  onBack: () => void;
}

export const ProjectDetailsTabs: React.FC<ProjectDetailsTabsProps> = ({ project, onBack }) => {
  const [activeTab, setActiveTab] = useState<'team' | 'advances' | 'subcontractors' | 'certificates' | 'letters' | 'invoices'>('team');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [confirmModal, setConfirmModal] = useState<{ message: string; onConfirm: () => void } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'under_signing': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'uploaded_to_platform': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'approved_achievement': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'disbursement_order': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'payment_order': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'under_transfer': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'transferred': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div dir="rtl" className="space-y-6 max-w-full overflow-hidden px-1 animate-fadeIn text-right select-none">
      {/* رأس لوحة تحكم تفاصيل المشروع */}
      <div className="bg-white p-4 lg:p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div>
          <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{project.project_code}</span>
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 mt-2 line-clamp-1">{project.name}</h2>
          <p className="text-xs lg:text-sm text-slate-500 mt-1">العميل المالك: {project.client_name} | الميزانية المعتمدة: <span className="font-bold text-slate-900">{Number(project.budget).toLocaleString('ar-SA')} ريال</span></p>
        </div>
        <button onClick={onBack} className="w-full md:w-auto px-4 py-2.5 border border-gray-200 text-slate-700 font-bold rounded-xl hover:bg-slate-900 hover:text-white text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm">
          <span>🔙 العودة للمشاريع</span>
        </button>
      </div>

      {/* شريط التبويبات المتجاوب والسريع */}
      <div className="flex overflow-x-auto whitespace-nowrap scrollbar-none border-b border-gray-200 bg-white rounded-xl shadow-sm p-1 gap-1">
        <button onClick={() => setActiveTab('team')} className={`flex-1 min-w-[110px] py-3.5 px-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'team' ? 'bg-blue-600 text-white font-black shadow' : 'text-slate-500 hover:bg-slate-50/50'}`}>♻️ فريق العمل</button>
        <button onClick={() => setActiveTab('advances')} className={`flex-1 min-w-[110px] py-3.5 px-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'advances' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50/50'}`}>💰 العُهد والمصاريف</button>
        <button onClick={() => setActiveTab('subcontractors')} className={`flex-1 min-w-[110px] py-3.5 px-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'subcontractors' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50/50'}`}>🏗️ مقاولو الباطن</button>
        <button onClick={() => setActiveTab('certificates')} className={`flex-1 min-w-[110px] py-3.5 px-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'certificates' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50/50'}`}>📄 المستخلصات</button>
        <button onClick={() => setActiveTab('letters')} className={`flex-1 min-w-[110px] py-3.5 px-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'letters' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50/50'}`}>✉️ الخطابات</button>
        <button onClick={() => setActiveTab('invoices')} className={`flex-1 min-w-[110px] py-3.5 px-2 text-xs font-bold rounded-lg transition-all ${activeTab === 'invoices' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50/50'}`}>📦 فواتير الموقع</button>
      </div>

      {/* حاوية محتويات التبويبات الفعالة الحقيقية */}
      <div className="bg-slate-100/40 p-2 rounded-2xl border border-gray-100">
        {activeTab === 'team' && (
          <ProjectTeamTab project={project} showToast={showToast} setConfirmModal={setConfirmModal} />
        )}

        {activeTab === 'advances' && (
          <ProjectAdvancesTab project={project} showToast={showToast} />
        )}

        {activeTab === 'subcontractors' && (
          <ProjectSubcontractorsTab project={project} showToast={showToast} />
        )}

        {activeTab === 'certificates' && (
          <ProjectCertificatesTab project={project} showToast={showToast} setConfirmModal={setConfirmModal} getStatusColor={getStatusColor} />
        )}

        {activeTab === 'letters' && (
          <ProjectLettersTab project={project} showToast={showToast} />
        )}

        {activeTab === 'invoices' && (
          <ProjectInvoicesTab project={project} showToast={showToast} />
        )}
      </div>

      {/* نظام التنبيهات الموحد */}
      {toast && (
        <div className="fixed bottom-5 left-5 z-50 p-4 bg-slate-900 text-white rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border border-slate-800 animate-fadeIn">
          <IconBell className="w-4 h-4 text-blue-400 animate-bounce" />
          <span>{toast.message}</span>
        </div>
      )}

      {confirmModal && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 space-y-5 text-center shadow-2xl border">
            <h3 className="text-sm font-black text-slate-900 leading-relaxed">{confirmModal.message}</h3>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button onClick={confirmModal.onConfirm} className="py-2.5 bg-rose-600 text-white font-bold rounded-xl text-xs hover:bg-rose-700 transition-colors">تأكيد</button>
              <button onClick={() => setConfirmModal(null)} className="py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200 transition-colors">تراجع</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};