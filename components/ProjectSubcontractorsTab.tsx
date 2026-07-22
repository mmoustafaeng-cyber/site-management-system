import React, { useState, useEffect } from 'react';
import type { Project, Subcontractor, SubcontractorContract } from '../types/project-erp';

// ======================================================
// 1. تعريف الأيقونات محلياً لضمان أقصى درجات الاستقرار وأمان الـ Build
// ======================================================

const IconSubcontractor = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M9 21v-2a4 4 0 0 0-4-4H3a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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

const IconPlus = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

interface ProjectSubcontractorsTabProps {
  project: Project;
  showToast: (message: string, type?: 'success' | 'error') => void;
  getSubcontractors: () => Promise<Subcontractor[]>;
  createSubcontractor: (sc: any) => Promise<Subcontractor>;
  getProjectSubcontractorContracts: (projectId: string) => Promise<SubcontractorContract[]>;
  createSubcontractorContract: (contract: any) => Promise<SubcontractorContract>;
}

// ======================================================
// 2. مكوّن تبويب مقاولي الباطن المكتمل والآمن
// ======================================================

export const ProjectSubcontractorsTab: React.FC<ProjectSubcontractorsTabProps> = ({
  project,
  showToast,
  getSubcontractors,
  createSubcontractor,
  getProjectSubcontractorContracts,
  createSubcontractorContract
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [subcontractors, setSubcontractors] = useState<Subcontractor[]>([]);
  const [contracts, setContracts] = useState<SubcontractorContract[]>([]);

  // استمارات العمليات
  const [subcontractorForm, setSubcontractorForm] = useState({
    name: '',
    commercial_register: '',
    phone_number: '',
    email: ''
  });

  const [contractForm, setContractForm] = useState({
    subcontractor_id: '',
    contract_number: '',
    total_amount: '',
    scope_of_work: '',
    start_date: '',
    end_date: ''
  });

  // دالة تحويل وضمان أمان البيانات الرقمية لمنع تعارضات الـ TypeScript
  const getFormattedAmount = (amount: any): number => {
    if (typeof amount === 'number') return amount;
    const parsed = parseFloat(amount);
    return isNaN(parsed) ? 0 : parsed;
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const scs = await getSubcontractors();
      const cons = await getProjectSubcontractorContracts(project.id);
      setSubcontractors(scs);
      setContracts(cons);
    } catch (err: any) {
      showToast(err.message || 'حدث خطأ أثناء تحميل بيانات مقاولي الباطن', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [project.id]);

  const handleNumericInput = (value: string, setter: (val: string) => void) => {
    if (/^\d*\.?\d*$/.test(value)) setter(value);
  };

  // تسجيل مقاول باطن جديد
  const handleCreateSubcontractor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subcontractorForm.name) return;
    try {
      await createSubcontractor({ ...subcontractorForm });
      showToast('تم تسجيل شركة مقاول الباطن بنجاح', 'success');
      setSubcontractorForm({
        name: '',
        commercial_register: '',
        phone_number: '',
        email: ''
      });
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل تسجيل مقاول الباطن', 'error');
    }
  };

  // اعتماد وتوقيع عقد عمل لمقاول الباطن
  const handleCreateContract = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contractForm.subcontractor_id || !contractForm.total_amount) return;
    
    // فحص وتحويل آمن للمبلغ لمنع أخطاء المعالجة الحسابية في TypeScript
    const parsedAmount = parseFloat(contractForm.total_amount);
    const finalAmount = isNaN(parsedAmount) ? 0 : parsedAmount;

    try {
      await createSubcontractorContract({
        project_id: project.id,
        subcontractor_id: contractForm.subcontractor_id,
        contract_number: contractForm.contract_number,
        total_amount: finalAmount,
        scope_of_work: contractForm.scope_of_work,
        start_date: contractForm.start_date || null,
        end_date: contractForm.end_date || null
      });
      showToast('تم اعتماد وتوثيق العقد بنجاح سحابياً', 'success');
      setContractForm({
        subcontractor_id: '',
        contract_number: '',
        total_amount: '',
        scope_of_work: '',
        start_date: '',
        end_date: ''
      });
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل اعتماد العقد الإنشائي', 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* نماذج الإدخال والإعداد لمقاولي الباطن */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* تسجيل مقاول باطن جديد */}
        <div className="bg-white p-4 lg:p-5 rounded-2xl border border-gray-100 space-y-4 shadow-sm text-right">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconSubcontractor className="w-4 h-4 text-indigo-500" />
            <span>تسجيل شركة مقاول باطن جديدة بالسيستم</span>
          </h3>
          <form onSubmit={handleCreateSubcontractor} className="space-y-3">
            <input 
              type="text" 
              required 
              placeholder="اسم الشركة المقاولة" 
              value={subcontractorForm.name} 
              onChange={e => setSubcontractorForm({ ...subcontractorForm, name: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
            />
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                placeholder="السجل التجاري" 
                value={subcontractorForm.commercial_register} 
                onChange={e => setSubcontractorForm({ ...subcontractorForm, commercial_register: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
              <input 
                type="text" 
                placeholder="رقم هاتف الشركة" 
                value={subcontractorForm.phone_number} 
                onChange={e => setSubcontractorForm({ ...subcontractorForm, phone_number: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
            </div>
            <input 
              type="email" 
              placeholder="البريد الإلكتروني الرسمي للشركة" 
              value={subcontractorForm.email} 
              onChange={e => setSubcontractorForm({ ...subcontractorForm, email: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
            />
            <button 
              type="submit" 
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
            >
              تسجيل المقاول في السيستم 🏗️
            </button>
          </form>
        </div>

        {/* إبرام وتوثيق عقد باطن جديد بالموقع */}
        <div className="bg-white p-4 lg:p-5 rounded-2xl border border-gray-100 space-y-4 shadow-sm text-right">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconFileText className="w-4 h-4 text-blue-500" />
            <span>توثيق وإبرام عقد عمل لمقاول باطن بالموقع</span>
          </h3>
          <form onSubmit={handleCreateContract} className="space-y-3">
            <select 
              required 
              value={contractForm.subcontractor_id} 
              onChange={e => setContractForm({ ...contractForm, subcontractor_id: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800"
            >
              <option value="">-- اختر الشركة المقاولة من السجلات --</option>
              {subcontractors.map(sc => (
                <option key={sc.id} value={sc.id}>{sc.name}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                required 
                placeholder="رقم العقد" 
                value={contractForm.contract_number} 
                onChange={e => setContractForm({ ...contractForm, contract_number: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
              <input 
                type="text" 
                inputMode="decimal" 
                required 
                placeholder="قيمة العقد الإجمالية (ريال)" 
                value={contractForm.total_amount} 
                onChange={e => handleNumericInput(e.target.value, (val) => setContractForm({ ...contractForm, total_amount: val }))} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 font-bold focus:outline-none focus:border-blue-500 text-slate-800" 
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="date" 
                value={contractForm.start_date} 
                onChange={e => setContractForm({ ...contractForm, start_date: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
              <input 
                type="date" 
                value={contractForm.end_date} 
                onChange={e => setContractForm({ ...contractForm, end_date: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
            </div>
            <input 
              type="text" 
              placeholder="نطاق العمل والمواصفات المتفق عليها بالتفصيل" 
              value={contractForm.scope_of_work} 
              onChange={e => setContractForm({ ...contractForm, scope_of_work: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
            />
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
            >
              اعتماد وتوثيق العقد رسمياً 📜
            </button>
          </form>
        </div>

      </div>

      {/* عقود مقاولي الباطن الإنشائية النشطة بالموقع */}
      <div className="space-y-4 text-right">
        <h4 className="font-black text-slate-800 text-xs">📊 قائمة وعقود مقاولي الباطن المعتمدة في هذا الموقع</h4>
        {loading ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 text-xs font-bold">جاري تحميل السجلات...</div>
        ) : contracts.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 text-xs font-bold">لا توجد عقود باطن مسجلة في هذا الموقع بعد.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 animate-fadeIn">
            {contracts.map(con => {
              const contractAmount = getFormattedAmount(con.total_amount);
              return (
                <div key={con.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-shadow relative">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>رقم العقد: {con.contract_number}</span>
                    <span className="bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-full font-bold text-[9px]">عقد باطن</span>
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-800">{con.subcontractors?.name || '—'}</p>
                    <h4 className="text-base lg:text-lg font-black text-emerald-700 mt-1">
                      {contractAmount.toLocaleString('ar-SA')} ريال
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 font-bold bg-slate-50 p-3 rounded-xl border border-slate-100 line-clamp-2 leading-relaxed">
                    {con.scope_of_work || 'لم يتم تسجيل مواصفات نطاق العمل بالتفصيل'}
                  </p>
                  <div className="pt-2.5 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>🗓️ من: {con.start_date || '—'}</span>
                    <span>إلى: {con.end_date || '—'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};