import React, { useState, useEffect } from 'react';
import type { Project, Employee, ProjectAdvance, ProjectExpense } from '@/types/project-erp';

// تعريف الأيقونات محلياً لضمان أقصى درجات الأمان وسرعة التجميع في الـ Canvas
const IconDollar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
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

const IconDownload = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

interface ProjectAdvancesTabProps {
  project: Project;
  showToast: (message: string, type?: 'success' | 'error') => void;
  getEmployees: () => Promise<Employee[]>;
  getProjectAdvances: (projectId: string) => Promise<ProjectAdvance[]>;
  createAdvance: (adv: any) => Promise<ProjectAdvance>;
  updateAdvanceStatus: (id: string, status: 'open' | 'settled') => Promise<void>;
  getProjectExpenses: (projectId: string) => Promise<ProjectExpense[]>;
  createExpense: (exp: any) => Promise<ProjectExpense>;
  uploadExpenseFile: (file: File, projectCode: string) => Promise<string>;
}

export const ProjectAdvancesTab: React.FC<ProjectAdvancesTabProps> = ({
  project,
  showToast,
  getEmployees,
  getProjectAdvances,
  createAdvance,
  updateAdvanceStatus,
  getProjectExpenses,
  createExpense,
  uploadExpenseFile
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);

  // مصفوفات البيانات
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [advances, setAdvances] = useState<ProjectAdvance[]>([]);
  const [expenses, setExpenses] = useState<ProjectExpense[]>([]);

  // استمارات الإدخال
  const [advanceForm, setAdvanceForm] = useState({
    employee_id: '',
    amount: '',
    purpose: '',
    advance_date: new Date().toISOString().split('T')[0]
  });

  const [expenseForm, setExpenseForm] = useState({
    employee_id: '',
    advance_id: '',
    expense_number: '',
    amount: '',
    description: '',
    file_url: '',
    expense_date: new Date().toISOString().split('T')[0]
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const emps = await getEmployees();
      const advs = await getProjectAdvances(project.id);
      const exps = await getProjectExpenses(project.id);

      setEmployees(emps);
      setAdvances(advs);
      setExpenses(exps);
    } catch (err: any) {
      showToast(err.message || 'حدث خطأ أثناء تحميل البيانات المالية للموقع', 'error');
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

  // صرف عهدة جديدة
  const handleCreateAdvance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!advanceForm.employee_id || !advanceForm.amount) return;
    try {
      await createAdvance({
        project_id: project.id,
        employee_id: advanceForm.employee_id,
        amount: Number(advanceForm.amount) || 0,
        advance_date: advanceForm.advance_date,
        purpose: advanceForm.purpose,
        status: 'open'
      });
      showToast('تم تسجيل وصرف العُهدة بنجاح', 'success');
      setAdvanceForm({
        employee_id: '',
        amount: '',
        purpose: '',
        advance_date: new Date().toISOString().split('T')[0]
      });
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل صرف العهدة', 'error');
    }
  };

  // تسوية العهدة (مفتوحة / مسواة)
  const handleToggleAdvanceStatus = async (id: string, currentStatus: 'open' | 'settled') => {
    try {
      const nextStatus = currentStatus === 'open' ? 'settled' : 'open';
      await updateAdvanceStatus(id, nextStatus);
      showToast('تم تحديث حالة العهدة بنجاح', 'success');
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل تحديث حالة العهدة', 'error');
    }
  };

  // رفع ملف الفاتورة النثرية اختيارياً
  const handleExpenseFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const url = await uploadExpenseFile(file, project.project_code);
      setExpenseForm(prev => ({ ...prev, file_url: url }));
      showToast('تم رفع صورة الفاتورة سحابياً', 'success');
    } catch (err: any) {
      showToast(err.message || 'فشل رفع الملف', 'error');
    } finally {
      setUploading(false);
    }
  };

  // تسجيل مصروف جديد من عهدة أو مباشر
  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseForm.employee_id || !expenseForm.amount) return;
    try {
      await createExpense({
        project_id: project.id,
        employee_id: expenseForm.employee_id,
        advance_id: expenseForm.advance_id || null,
        expense_number: expenseForm.expense_number,
        amount: Number(expenseForm.amount) || 0,
        description: expenseForm.description,
        file_url: expenseForm.file_url,
        expense_date: expenseForm.expense_date
      });
      showToast('تم تسجيل مصروف الموقع بنجاح', 'success');
      setExpenseForm({
        employee_id: '',
        advance_id: '',
        expense_number: '',
        amount: '',
        description: '',
        file_url: '',
        expense_date: new Date().toISOString().split('T')[0]
      });
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل تسجيل المصروف', 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* استمارات العمليات المالية - شبكة مرنة */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* نموذج صرف العُهد */}
        <div className="bg-white p-4 lg:p-5 rounded-2xl border border-gray-100 space-y-4 shadow-sm text-right">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconDollar className="w-4 h-4 text-emerald-500" />
            <span>صرف عُهدة مالية جديدة لمهندس</span>
          </h3>
          <form onSubmit={handleCreateAdvance} className="space-y-3">
            <select 
              required 
              value={advanceForm.employee_id} 
              onChange={e => setAdvanceForm({ ...advanceForm, employee_id: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800"
            >
              <option value="">-- اختر المهندس المستلم للعهدة --</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.full_name}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                inputMode="decimal" 
                required 
                placeholder="المبلغ (ريال)" 
                value={advanceForm.amount} 
                onChange={e => handleNumericInput(e.target.value, (val) => setAdvanceForm({ ...advanceForm, amount: val }))} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 font-bold focus:outline-none focus:border-blue-500 text-slate-800" 
              />
              <input 
                type="date" 
                required 
                value={advanceForm.advance_date} 
                onChange={e => setAdvanceForm({ ...advanceForm, advance_date: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
            </div>
            <input 
              type="text" 
              required 
              placeholder="بيان الغرض من العهدة بالتفصيل" 
              value={advanceForm.purpose} 
              onChange={e => setAdvanceForm({ ...advanceForm, purpose: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
            />
            <button 
              type="submit" 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
            >
              صرف العهدة كاش 💵
            </button>
          </form>
        </div>

        {/* نموذج تسوية المصاريف */}
        <div className="bg-white p-4 lg:p-5 rounded-2xl border border-gray-100 space-y-4 shadow-sm text-right">
          <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
            <IconFileText className="w-4 h-4 text-blue-500" />
            <span>تسجيل مصروف وتنزيله من عُهدة المهندس</span>
          </h3>
          <form onSubmit={handleCreateExpense} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select 
                required 
                value={expenseForm.employee_id} 
                onChange={e => setExpenseForm({ ...expenseForm, employee_id: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800"
              >
                <option value="">-- المهندس الصارف --</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.full_name}</option>
                ))}
              </select>
              <select 
                value={expenseForm.advance_id} 
                onChange={e => setExpenseForm({ ...expenseForm, advance_id: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800"
              >
                <option value="">خصماً من عُهدة؟ (اختياري)</option>
                {advances.filter(a => a.status === 'open').map(adv => (
                  <option key={adv.id} value={adv.id}>
                    {`${adv.employees?.full_name || ''} (${adv.amount} ريال)`}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input 
                type="text" 
                placeholder="رقم الفاتورة" 
                value={expenseForm.expense_number} 
                onChange={e => setExpenseForm({ ...expenseForm, expense_number: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
              <input 
                type="text" 
                inputMode="decimal" 
                required 
                placeholder="القيمة (ريال)" 
                value={expenseForm.amount} 
                onChange={e => handleNumericInput(e.target.value, (val) => setExpenseForm({ ...expenseForm, amount: val }))} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 font-bold focus:outline-none focus:border-blue-500 text-slate-800" 
              />
              <input 
                type="date" 
                required 
                value={expenseForm.expense_date} 
                onChange={e => setExpenseForm({ ...expenseForm, expense_date: e.target.value })} 
                className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
              />
            </div>
            <input 
              type="text" 
              required 
              placeholder="بيان الشراء والصرف بالتفصيل" 
              value={expenseForm.description} 
              onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })} 
              className="w-full px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 gap-2">
              <input type="file" accept="image/*,application/pdf" onChange={handleExpenseFile} className="text-xs" />
              {uploading && <span className="text-[10px] text-blue-500 animate-pulse font-bold">جاري الرفع سحابياً...</span>}
            </div>
            <button 
              type="submit" 
              disabled={uploading} 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition-all disabled:opacity-50"
            >
              إثبات وتسجيل المصروف 🧾
            </button>
          </form>
        </div>

      </div>

      {/* سجل العُهد المالية الحالية */}
      <div className="space-y-4 text-right">
        <h4 className="font-black text-slate-800 text-xs">📊 سجل ميزانيات العُهد المالية الحالية وموقف الصرف</h4>
        {loading ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 text-xs font-bold">جاري تحميل السجلات...</div>
        ) : advances.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 text-xs font-bold">لا توجد عُهد مسجلة بعد لهذا الموقع.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {advances.map(a => (
              <div key={a.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-slate-400">عهدة موقع</span>
                  <button 
                    onClick={() => handleToggleAdvanceStatus(a.id, a.status)} 
                    className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${a.status === 'open' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-green-50 text-green-600 border border-green-100'}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${a.status === 'open' ? 'bg-orange-500' : 'bg-green-500'}`}></span>
                    {a.status === 'open' ? 'مفتوحة (تحت الصرف)' : 'تمت التسوية بالكامل'}
                  </button>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold">{a.employees?.full_name || '—'}</p>
                  <h4 className="text-base lg:text-lg font-black text-slate-900 mt-1">{Number(a.amount).toLocaleString('ar-SA')} ريال</h4>
                </div>
                <div className="pt-2 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>🗓️ {a.advance_date}</span>
                  <span className="line-clamp-1">{a.purpose}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* سجل الفواتير والمصروفات النثرية */}
      <div className="space-y-4 text-right">
        <h4 className="font-black text-slate-800 text-xs">📋 فواتير المصاريف التفصيلية المرفوعة من الموقع</h4>
        {loading ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 text-xs font-bold">جاري تحميل السجلات...</div>
        ) : expenses.length === 0 ? (
          <div className="p-8 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 text-xs font-bold">لا توجد مصاريف نثرية مسجلة بعد.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
            {expenses.map(e => (
              <div key={e.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>فاتورة رقم: {e.expense_number || 'بدون رقم'}</span>
                    <span>🗓️ {e.expense_date}</span>
                  </div>
                  <h4 className="text-base font-black text-red-600">{Number(e.amount).toLocaleString('ar-SA')} ريال</h4>
                  <p className="text-xs text-slate-700 font-medium line-clamp-2 leading-relaxed">{e.description}</p>
                </div>
                <div className="pt-2 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>الصارف: {e.employees?.full_name || '—'}</span>
                  {e.file_url ? (
                    <a href={e.file_url} target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline flex items-center gap-1 text-[10px]">
                      <IconDownload className="w-3.5 h-3.5" />
                      <span>عرض الفاتورة</span>
                    </a>
                  ) : <span className="text-slate-300">بدون مرفق</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};