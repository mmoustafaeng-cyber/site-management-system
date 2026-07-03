import React, { useState, useEffect } from 'react';
import {
  Project,
  ProjectCertificate,
  ProjectLetter,
  ProjectInvoice,
  getProjectCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate,
  getProjectLetters,
  createLetter,
  deleteLetter,
  uploadLetterFile,
  getProjectInvoices,
  createInvoice,
  deleteInvoice,
  uploadInvoiceFile,
  CertificateInput,
  LetterInput,
  InvoiceInput
} from '@/services/project.service';
import { 
  getEmployees, 
  getEmployeesByProject, 
  assignEmployeeToProject, 
  Employee 
} from '@/services/employee.service';
import {
  ProjectAdvance,
  ProjectExpense,
  Subcontractor,
  SubcontractorContract,
  getProjectAdvances,
  createAdvance,
  updateAdvanceStatus,
  getProjectExpenses,
  createExpense,
  uploadExpenseFile,
  getSubcontractors,
  createSubcontractor,
  getProjectSubcontractorContracts,
  createSubcontractorContract,
  AdvanceInput,
  ExpenseInput,
  SubcontractorInput,
  SubcontractorContractInput
} from '@/services/finance.service';

interface ProjectDetailsTabsProps {
  project: Project;
  onBack: () => void;
}

export const ProjectDetailsTabs: React.FC<ProjectDetailsTabsProps> = ({ project, onBack }) => {
  const [activeTab, setActiveTab] = useState<'team' | 'advances' | 'subcontractors' | 'certificates' | 'letters' | 'invoices'>('team');
  const [loading, setLoading] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);

  // مصفوفات البيانات
  const [teamEmployees, setTeamEmployees] = useState<Employee[]>([]);
  const [allCompanyEmployees, setAllCompanyEmployees] = useState<Employee[]>([]);
  const [certificates, setCertificates] = useState<ProjectCertificate[]>([]);
  const [letters, setLetters] = useState<ProjectLetter[]>([]);
  const [invoices, setInvoices] = useState<ProjectInvoice[]>([]);
  const [advances, setAdvances] = useState<ProjectAdvance[]>([]);
  const [expenses, setExpenses] = useState<ProjectExpense[]>([]);
  const [subcontractors, setSubcontractors] = useState<Subcontractor[]>([]);
  const [contracts, setContracts] = useState<SubcontractorContract[]>([]);

  // النماذج الكلاسيكية
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('');
  const [certForm, setCertForm] = useState<{
    certificate_number: string;
    type: 'labor' | 'materials' | 'subcontractor';
    date_from: string;
    date_to: string;
    status: 'under_signing' | 'uploaded_to_platform' | 'approved_achievement' | 'disbursement_order' | 'payment_order' | 'under_transfer' | 'transferred';
  }>({ certificate_number: '', type: 'labor', date_from: '', date_to: '', status: 'under_signing' });

  const [letterForm, setLetterForm] = useState<{ letter_name: string; letter_number: string; letter_type: 'outgoing' | 'incoming'; pdf_url: string; }>({ letter_name: '', letter_number: '', letter_type: 'outgoing', pdf_url: '' });
  
  // تحويل أنواع المبالغ لـ string في الاستمارات لتمكين الكتابة الحرة كـ نص ثم تحويلها لـ number عند الإرسال
  const [invoiceForm, setInvoiceForm] = useState<{ invoice_number: string; amount: string; file_url: string; }>({ invoice_number: '', amount: '', file_url: '' });
  const [advanceForm, setAdvanceForm] = useState<{ employee_id: string; amount: string; purpose: string; advance_date: string; }>({ employee_id: '', amount: '', purpose: '', advance_date: new Date().toISOString().split('T')[0] });
  const [expenseForm, setExpenseForm] = useState<{ employee_id: string; advance_id: string; expense_number: string; amount: string; description: string; file_url: string; expense_date: string; }>({ employee_id: '', advance_id: '', expense_number: '', amount: '', description: '', file_url: '', expense_date: new Date().toISOString().split('T')[0] });
  const [subcontractorForm, setSubcontractorForm] = useState<{ name: string; commercial_register: string; phone_number: string; email: string; }>({ name: '', commercial_register: '', phone_number: '', email: '' });
  const [contractForm, setContractForm] = useState<{ subcontractor_id: string; contract_number: string; total_amount: string; scope_of_work: string; start_date: string; end_date: string; }>({ subcontractor_id: '', contract_number: '', total_amount: '', scope_of_work: '', start_date: '', end_date: '' });

  const loadTabData = async () => {
    try {
      setLoading(true);
      const allEmployees = await getEmployees();
      setAllCompanyEmployees(allEmployees);

      if (activeTab === 'team') {
        const team = await getEmployeesByProject(project.id);
        setTeamEmployees(team);
        setAllCompanyEmployees(allEmployees.filter(emp => emp.current_project_id !== project.id));
      } else if (activeTab === 'certificates') {
        setCertificates(await getProjectCertificates(project.id));
      } else if (activeTab === 'letters') {
        setLetters(await getProjectLetters(project.id));
      } else if (activeTab === 'invoices') {
        setInvoices(await getProjectInvoices(project.id));
      } else if (activeTab === 'advances') {
        setAdvances(await getProjectAdvances(project.id));
        setExpenses(await getProjectExpenses(project.id));
      } else if (activeTab === 'subcontractors') {
        setSubcontractors(await getSubcontractors());
        setContracts(await getProjectSubcontractorContracts(project.id));
      }
    } catch (err: any) { alert(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { loadTabData(); }, [activeTab, project.id]);

  // دالة فلترة المدخلات للسماح بالأرقام والنقطة العشرية فقط (تمنع الحروف تماماً أثناء الكتابة)
  const handleNumericInput = (value: string, setter: (val: string) => void) => {
    if (/^\d*\.?\d*$/.test(value)) {
      setter(value);
    }
  };

  const handleAssignEmployee = async (e: React.FormEvent) => {
    e.preventDefault(); if (!selectedEmployeeId) return;
    try { await assignEmployeeToProject(selectedEmployeeId, project.id); alert('تم تعيين الموظف بنجاح'); setSelectedEmployeeId(''); loadTabData(); } catch (err: any) { alert(err.message); }
  };

  const handleRemoveEmployee = async (id: string) => {
    if (confirm('إزالة الموظف؟')) { try { await assignEmployeeToProject(id, null); loadTabData(); } catch (err: any) { alert(err.message); } }
  };

  const handleCreateAdvance = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAdvance({ project_id: project.id, employee_id: advanceForm.employee_id, amount: Number(advanceForm.amount) || 0, advance_date: advanceForm.advance_date, purpose: advanceForm.purpose });
      alert('تم تسجيل العُهدة بنجاح'); setAdvanceForm({ employee_id: '', amount: '', purpose: '', advance_date: new Date().toISOString().split('T')[0] }); loadTabData();
    } catch (err: any) { alert(err.message); }
  };

  const handleToggleAdvanceStatus = async (id: string, currentStatus: 'open' | 'settled') => {
    try { await updateAdvanceStatus(id, currentStatus === 'open' ? 'settled' : 'open'); loadTabData(); } catch (err: any) { alert(err.message); }
  };

  const handleExpenseFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    try { setUploading(true); const url = await uploadExpenseFile(file, project.project_code); setExpenseForm(prev => ({ ...prev, file_url: url })); alert('تم رفع الفاتورة'); } catch (err: any) { alert(err.message); } finally { setUploading(false); }
  };

  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createExpense({ project_id: project.id, employee_id: expenseForm.employee_id, advance_id: expenseForm.advance_id || null, expense_number: expenseForm.expense_number, amount: Number(expenseForm.amount) || 0, description: expenseForm.description, file_url: expenseForm.file_url, expense_date: expenseForm.expense_date });
      alert('تم تسجيل المصروف بنجاح'); setExpenseForm({ employee_id: '', advance_id: '', expense_number: '', amount: '', description: '', file_url: '', expense_date: new Date().toISOString().split('T')[0] }); loadTabData();
    } catch (err: any) { alert(err.message); }
  };

  const handleCreateSubcontractor = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await createSubcontractor({ ...subcontractorForm }); alert('تم تسجيل المقاول بنجاح'); setSubcontractorForm({ name: '', commercial_register: '', phone_number: '', email: '' }); loadTabData(); } catch (err: any) { alert(err.message); }
  };

  const handleCreateContract = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSubcontractorContract({ project_id: project.id, subcontractor_id: contractForm.subcontractor_id, contract_number: contractForm.contract_number, total_amount: Number(contractForm.total_amount) || 0, scope_of_work: contractForm.scope_of_work, start_date: contractForm.start_date, end_date: contractForm.end_date });
      alert('تم توثيق العقد بنجاح'); setContractForm({ subcontractor_id: '', contract_number: '', total_amount: '', scope_of_work: '', start_date: '', end_date: '' }); loadTabData();
    } catch (err: any) { alert(err.message); }
  };

  const handleCreateCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await createCertificate({ project_id: project.id, ...certForm }); alert('تم إضافة المستخلص'); setCertForm({ certificate_number: '', type: 'labor', date_from: '', date_to: '', status: 'under_signing' }); loadTabData(); } catch (err: any) { alert(err.message); }
  };

  const handleStatusChange = async (id: string, newStatus: any) => {
    try { await updateCertificate(id, { status: newStatus }); loadTabData(); } catch (err: any) { alert(err.message); }
  };

  const handleLetterFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    try { setUploading(true); const url = await uploadLetterFile(file, project.project_code); setLetterForm(prev => ({ ...prev, pdf_url: url })); alert('تم رفع ملف الخطاب بنجاح'); } catch (err: any) { alert(err.message); } finally { setUploading(false); }
  };

  const handleCreateLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await createLetter({ project_id: project.id, ...letterForm }); alert('تم تسجيل الخطاب بنجاح'); setLetterForm({ letter_name: '', letter_number: '', letter_type: 'outgoing', pdf_url: '' }); loadTabData(); } catch (err: any) { alert(err.message); }
  };

  const handleInvoiceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    try { setUploading(true); const url = await uploadInvoiceFile(file, project.project_code); setInvoiceForm(prev => ({ ...prev, file_url: url })); alert('تم رفع ملف الفاتورة بنجاح'); } catch (err: any) { alert(err.message); } finally { setUploading(false); }
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createInvoice({ project_id: project.id, invoice_number: invoiceForm.invoice_number, amount: Number(invoiceForm.amount) || 0, file_url: invoiceForm.file_url });
      alert('تم تسجيل الفاتورة بنجاح'); setInvoiceForm({ invoice_number: '', amount: '', file_url: '' }); loadTabData();
    } catch (err: any) { alert(err.message); }
  };

  return (
    <div dir="rtl" className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{project.project_code}</span>
          <h2 className="text-2xl font-black text-slate-900 mt-2">لوحة التحكم الشاملة: {project.name}</h2>
          <p className="text-sm text-slate-500 mt-0.5">العميل: {project.client_name} | الميزانية: <span className="font-bold">{Number(project.budget).toLocaleString('ar-SA')} ريال</span></p>
        </div>
        <button onClick={onBack} className="px-4 py-2 border border-gray-300 text-slate-700 font-bold rounded-xl hover:bg-gray-50 text-sm">🔙 العودة</button>
      </div>

      <div className="flex flex-wrap border-b border-gray-200 bg-white rounded-xl overflow-hidden shadow-sm">
        <button onClick={() => setActiveTab('team')} className={`flex-1 min-w-[120px] py-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === 'team' ? 'border-blue-600 text-blue-600 bg-blue-50/40' : 'border-transparent text-slate-500'}`}>👷 فريق العمل</button>
        <button onClick={() => setActiveTab('advances')} className={`flex-1 min-w-[120px] py-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === 'advances' ? 'border-blue-600 text-blue-600 bg-blue-50/40' : 'border-transparent text-slate-500'}`}>💰 العُهد والمصاريف</button>
        <button onClick={() => setActiveTab('subcontractors')} className={`flex-1 min-w-[120px] py-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === 'subcontractors' ? 'border-blue-600 text-blue-600 bg-blue-50/40' : 'border-transparent text-slate-500'}`}>🏗️ مقاولو الباطن</button>
        <button onClick={() => setActiveTab('certificates')} className={`flex-1 min-w-[120px] py-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === 'certificates' ? 'border-blue-600 text-blue-600 bg-blue-50/40' : 'border-transparent text-slate-500'}`}>📄 المستخلصات</button>
        <button onClick={() => setActiveTab('letters')} className={`flex-1 min-w-[120px] py-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === 'letters' ? 'border-blue-600 text-blue-600 bg-blue-50/40' : 'border-transparent text-slate-500'}`}>✉️ الخطابات</button>
        <button onClick={() => setActiveTab('invoices')} className={`flex-1 min-w-[120px] py-3.5 text-xs font-bold border-b-2 transition-all ${activeTab === 'invoices' ? 'border-blue-600 text-blue-600 bg-blue-50/40' : 'border-transparent text-slate-500'}`}>📦 فواتير الموقع</button>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        {activeTab === 'team' && (
          <div className="space-y-6">
            <form onSubmit={handleAssignEmployee} className="flex flex-col sm:flex-row gap-3 bg-slate-50 p-4 rounded-xl border items-end">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-700 mb-1">تعيين موظف جديد بالموقع</label>
                <select value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white">
                  <option value="">-- اختر موظفاً --</option>
                  {allCompanyEmployees.map(emp => <option key={emp.id} value={emp.id}>{emp.full_name} | {emp.job_title}</option>)}
                </select>
              </div>
              <button type="submit" disabled={!selectedEmployeeId} className="bg-blue-600 text-white font-bold px-6 py-1.5 rounded-lg text-sm">ضم الموظف</button>
            </form>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-sm text-right text-slate-500">
                <thead className="text-xs bg-slate-50 border-b">
                  <tr><th>كود الموظف</th><th>الاسم</th><th>المسمى الوظيفي</th><th className="text-center">الإجراء</th></tr>
                </thead>
                <tbody className="divide-y">
                  {teamEmployees.length === 0 ? <tr><td colSpan={4} className="text-center py-6 text-xs">لا يوجد موظفين مسجلين.</td></tr> : teamEmployees.map(emp => (
                    <tr key={emp.id}>
                      <td className="px-4 py-3 font-bold text-blue-600">{emp.employee_code}</td><td className="px-4 py-3 font-medium">{emp.full_name}</td><td className="px-4 py-3">{emp.job_title}</td>
                      <td className="px-4 py-3 text-center"><button type="button" onClick={() => handleRemoveEmployee(emp.id)} className="text-red-600 font-bold text-xs">❌ سحب</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'advances' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-4 rounded-xl border space-y-4">
                <h3 className="font-bold text-sm">💰 صرف عُهدة جديدة لمهندس</h3>
                <form onSubmit={handleCreateAdvance} className="space-y-3">
                  <select required value={advanceForm.employee_id} onChange={e => setAdvanceForm(p => ({ ...p, employee_id: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white">
                    <option value="">-- اختر المهندس --</option>
                    {allCompanyEmployees.map(emp => <option key={emp.id} value={emp.id}>{emp.full_name}</option>)}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    {/* 👇 تم تحويل المدخل إلى نص حر يقبل الكتابة المباشرة بدون أسهم ويمنع الحروف 👇 */}
                    <input type="text" inputMode="decimal" required placeholder="المبلغ (كتابة حرة)" value={advanceForm.amount} onChange={e => handleNumericInput(e.target.value, (val) => setAdvanceForm(p => ({ ...p, amount: val })))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white" />
                    <input type="date" required value={advanceForm.advance_date} onChange={e => setAdvanceForm(p => ({ ...p, advance_date: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  </div>
                  <input type="text" required placeholder="الغرض من العهدة" value={advanceForm.purpose} onChange={e => setAdvanceForm(p => ({ ...p, purpose: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-1.5 rounded-lg text-sm">تسجيل الصرف كاش</button>
                </form>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border space-y-4">
                <h3 className="font-bold text-sm">🧾 تسجيل مصروف (فاتورة موقع طارئة)</h3>
                <form onSubmit={handleCreateExpense} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <select required value={expenseForm.employee_id} onChange={e => setExpenseForm(p => ({ ...p, employee_id: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white">
                      <option value="">-- المهندس الصارف --</option>
                      {allCompanyEmployees.map(emp => <option key={emp.id} value={emp.id}>{emp.full_name}</option>)}
                    </select>
                    <select value={expenseForm.advance_id} onChange={e => setExpenseForm(p => ({ ...p, advance_id: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white">
                      <option value="">خصماً من عُهدة؟</option>
                      {advances.filter(a => a.status === 'open').map(adv => <option key={adv.id} value={adv.id}>{ `${adv.employees?.full_name || ''} (${adv.amount} ريال)` }</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input type="text" placeholder="رقم الفاتورة" value={expenseForm.expense_number} onChange={e => setExpenseForm(p => ({ ...p, expense_number: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                    {/* 👇 تم تعديل حقل قيمة الفاتورة النثرية 👇 */}
                    <input type="text" inputMode="decimal" required placeholder="القيمة" value={expenseForm.amount} onChange={e => handleNumericInput(e.target.value, (val) => setExpenseForm(p => ({ ...p, amount: val })))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white" />
                    <input type="date" required value={expenseForm.expense_date} onChange={e => setExpenseForm(p => ({ ...p, expense_date: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  </div>
                  <input type="text" required placeholder="بيان الشراء بالتفصيل" value={expenseForm.description} onChange={e => setExpenseForm(p => ({ ...p, description: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  <div>
                    <input type="file" accept="image/*,application/pdf" onChange={handleExpenseFile} className="text-xs w-full" />
                    {uploading && <span className="text-[10px] text-blue-500 animate-pulse">جاري الرفع...</span>}
                  </div>
                  <button type="submit" disabled={uploading} className="w-full bg-blue-600 text-white font-bold py-1.5 rounded-lg text-sm">إدراج المصروف</button>
                </form>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-xs">📊 سجل العُهد المسلّمة وموقفها</h4>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-sm text-right text-slate-500">
                  <thead className="text-xs bg-slate-50 border-b">
                    <tr><th>المهندس المسؤول</th><th>المبلغ المستلم</th><th>التاريخ</th><th>الغرض</th><th className="text-center">الموقف</th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {advances.map(a => (
                      <tr key={a.id}>
                        <td className="px-4 py-3 font-medium">{a.employees?.full_name}</td><td className="px-4 py-3 font-bold">{a.amount} ريال</td><td className="px-4 py-3 text-xs">{a.advance_date}</td><td className="px-4 py-3 text-slate-600">{a.purpose}</td>
                        <td className="px-4 py-3 text-center">
                          <button type="button" onClick={() => handleToggleAdvanceStatus(a.id, a.status as any)} className={`px-3 py-1 rounded-full text-xs font-bold ${a.status === 'open' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}`}>{a.status === 'open' ? '⏳ مفتوحة' : '✅ تم التسوية'}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-xs">📋 فواتير المصاريف المرفوعة</h4>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-sm text-right text-slate-500">
                  <thead className="text-xs bg-slate-50 border-b">
                    <tr><th>رقم الفاتورة</th><th>البيان والشراء</th><th>القيمة</th><th>التاريخ</th><th className="text-center">المرفق</th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {expenses.map(e => (
                      <tr key={e.id}>
                        <td className="px-4 py-3 font-bold">{e.expense_number || 'بدون رقم'}</td><td className="px-4 py-3">{e.description} <span className="text-[10px] text-slate-400 block">بواسطة: {e.employees?.full_name}</span></td><td className="px-4 py-3 font-bold text-red-600">{e.amount} ريال</td><td className="px-4 py-3 text-xs">{e.expense_date}</td>
                        <td className="px-4 py-3 text-center">{e.file_url ? <a href={e.file_url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 font-bold hover:underline">📥 عرض</a> : 'لا يوجد'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'subcontractors' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-4 rounded-xl border space-y-4">
                <h3 className="font-bold text-sm">🏢 تسجيل شركة مقاول باطن جديدة</h3>
                <form onSubmit={handleCreateSubcontractor} className="space-y-3">
                  <input type="text" required placeholder="اسم الشركة المقاولة" value={subcontractorForm.name} onChange={e => setSubcontractorForm(p => ({ ...p, name: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="السجل التجاري" value={subcontractorForm.commercial_register} onChange={e => setSubcontractorForm(p => ({ ...p, commercial_register: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                    <input type="text" placeholder="رقم الهاتف" value={subcontractorForm.phone_number} onChange={e => setSubcontractorForm(p => ({ ...p, phone_number: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  </div>
                  <input type="email" placeholder="البريد الإلكتروني للشركة" value={subcontractorForm.email} onChange={e => setSubcontractorForm(p => ({ ...p, email: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  <button type="submit" className="w-full bg-slate-900 text-white font-bold py-1.5 rounded-lg text-sm">تسجيل المقاول</button>
                </form>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border space-y-4">
                <h3 className="font-bold text-sm">📜 توثيق عقد مقاول باطن بالموقع</h3>
                <form onSubmit={handleCreateContract} className="space-y-3">
                  <select required value={contractForm.subcontractor_id} onChange={e => setContractForm(p => ({ ...p, subcontractor_id: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white">
                    <option value="">-- اختر الشركة المقاولة --</option>
                    {subcontractors.map(sc => <option key={sc.id} value={sc.id}>{sc.name}</option>)}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" required placeholder="رقم العقد" value={contractForm.contract_number} onChange={e => setContractForm(p => ({ ...p, contract_number: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                    {/* 👇 تم تعديل حقل قيمة عقد مقاول الباطن لكتابة حرة 👇 */}
                    <input type="text" inputMode="decimal" required placeholder="قيمة العقد المالي" value={contractForm.total_amount} onChange={e => handleNumericInput(e.target.value, (val) => setContractForm(p => ({ ...p, total_amount: val })))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" value={contractForm.start_date} onChange={e => setContractForm(p => ({ ...p, start_date: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                    <input type="date" value={contractForm.end_date} onChange={e => setContractForm(p => ({ ...p, end_date: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  </div>
                  <input type="text" placeholder="نطاق العمل المتفق عليه" value={contractForm.scope_of_work} onChange={e => setContractForm(p => ({ ...p, scope_of_work: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" />
                  <button type="submit" className="w-full bg-blue-600 text-white font-bold py-1.5 rounded-lg text-sm">اعتماد العقد رسمياً</button>
                </form>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-xs">📊 عقود مقاولي الباطن النشطة</h4>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-sm text-right text-slate-500">
                  <thead className="text-xs bg-slate-50 border-b">
                    <tr><th>رقم العقد</th><th>اسم المقاول</th><th>نطاق العمل</th><th>قيمة العقد</th><th>الفترة الزمنية</th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {contracts.length === 0 ? <tr><td colSpan={5} className="text-center py-6 text-xs">لا توجد عقود مسجلة.</td></tr> : contracts.map(con => (
                      <tr key={con.id}>
                        <td className="px-4 py-3 font-bold text-blue-600">{con.contract_number}</td><td className="px-4 py-3 font-medium">{con.subcontractors?.name}</td><td className="px-4 py-3">{con.scope_of_work || 'غير محدد'}</td><td className="px-4 py-3 font-black text-emerald-700">{Number(con.total_amount).toLocaleString('ar-SA')} ريال</td>
                        <td className="px-4 py-3 text-xs text-slate-500">من: {con.start_date || '—'} إلى: {con.end_date || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateCertificate} className="grid grid-cols-1 md:grid-cols-5 gap-3 bg-slate-50 p-4 rounded-xl border items-end">
              <div><label className="block text-xs font-bold mb-1">رقم المستخلص</label><input type="text" required value={certForm.certificate_number} onChange={e => setCertForm(p => ({ ...p, certificate_number: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-bold mb-1">النوع</label><select value={certForm.type} onChange={e => setCertForm(p => ({ ...p, type: e.target.value as any }))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white"><option value="labor">عمالة</option><option value="materials">مواد</option><option value="subcontractor">مقاول باطن</option></select></div>
              <div><label className="block text-xs font-bold mb-1">من</label><input type="date" required value={certForm.date_from} onChange={e => setCertForm(p => ({ ...p, date_from: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-bold mb-1">إلى</label><input type="date" required value={certForm.date_to} onChange={e => setCertForm(p => ({ ...p, date_to: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" /></div>
              <button type="submit" className="bg-blue-600 text-white font-bold py-1.5 rounded-lg text-sm">إضافة</button>
            </form>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-sm text-right text-slate-500">
                <thead className="text-xs bg-slate-50 border-b">
                  <tr><th>رقم المستخلص</th><th>النوع</th><th>الفترة</th><th>الحالة والتوقيعات</th><th>الإجراء</th></tr>
                </thead>
                <tbody className="divide-y">
                  {certificates.length === 0 ? <tr><td colSpan={5} className="text-center py-6 text-xs">لا توجد مستخلصات.</td></tr> : certificates.map(c => (
                    <tr key={c.id}>
                      <td className="px-4 py-3 font-bold">{c.certificate_number}</td><td>{c.type === 'labor' ? '👷 عمالة' : c.type === 'materials' ? '📦 مواد' : '🏗️ مقاول باطن'}</td><td>من {c.date_from} إلى {c.date_to}</td>
                      <td>
                        <select value={c.status} onChange={(e) => handleStatusChange(c.id, e.target.value)} className="px-2 py-1 rounded text-xs font-bold border">
                          <option value="under_signing">✍️ في التوقيع</option><option value="uploaded_to_platform">🌐 المنصة</option><option value="approved_achievement">📜 اعتماد إنجاز</option><option value="disbursement_order">🧾 الصرف</option><option value="payment_order">💵 الدفع</option><option value="under_transfer">🔄 في التحويل</option><option value="transferred">✅ تم التحويل</option>
                        </select>
                      </td>
                      <td className="px-4 py-3"><button type="button" onClick={async () => { if(confirm('حذف؟')) { await deleteCertificate(c.id); loadTabData(); } }} className="text-red-500 text-xs font-bold">حذف</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'letters' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateLetter} className="grid grid-cols-1 md:grid-cols-5 gap-3 bg-slate-50 p-4 rounded-xl border items-end">
              <div><label className="block text-xs font-bold mb-1">الموضوع</label><input type="text" required value={letterForm.letter_name} onChange={e => setLetterForm(p => ({ ...p, letter_name: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-bold mb-1">رقم الخطاب</label><input type="text" required value={letterForm.letter_number} onChange={e => setLetterForm(p => ({ ...p, letter_number: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" /></div>
              <div><label className="block text-xs font-bold mb-1">النوع</label><select value={letterForm.letter_type} onChange={e => setLetterForm(p => ({ ...p, letter_type: e.target.value as any }))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white"><option value="outgoing">صادر ↗️</option><option value="incoming">وارد ↘️</option></select></div>
              <div><label className="block text-xs font-bold mb-1">ملف PDF</label><input type="file" accept="application/pdf" onChange={handleLetterFile} className="w-full text-xs" /></div>
              <button type="submit" disabled={uploading || !letterForm.pdf_url} className="bg-blue-600 text-white font-bold py-1.5 rounded-lg text-sm">تسجيل</button>
            </form>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-sm text-right text-gray-500">
                <thead className="text-xs bg-slate-50 border-b">
                  <tr><th>رقم الخطاب</th><th>الموضوع</th><th>الاتجاه</th><th>الملف</th><th>الإجراء</th></tr>
                </thead>
                <tbody className="divide-y">
                  {letters.length === 0 ? <tr><td colSpan={5} className="text-center py-6 text-xs">لا توجد خطابات.</td></tr> : letters.map(l => (
                    <tr key={l.id}>
                      <td className="px-4 py-3 font-bold">{l.letter_number}</td><td>{l.letter_name}</td>
                      <td><span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-100">{l.letter_type === 'outgoing' ? 'صادر ↗️' : 'وارد ↘️'}</span></td>
                      <td>{l.pdf_url ? <a href={l.pdf_url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 font-bold hover:underline">📥 عرض</a> : 'لا يوجد'}</td>
                      <td className="px-4 py-3"><button type="button" onClick={async () => { if(confirm('حذف؟')) { await deleteLetter(l.id); loadTabData(); } }} className="text-red-500 text-xs font-bold">حذف</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateInvoice} className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border items-end">
              <div><label className="block text-xs font-bold mb-1">رقم الفاتورة</label><input type="text" required value={invoiceForm.invoice_number} onChange={e => setInvoiceForm(p => ({ ...p, invoice_number: e.target.value }))} className="w-full px-3 py-1.5 border rounded-lg text-sm" /></div>
              {/* 👇 تم تعديل حقل قيمة فاتورة التوريد الإجمالية 👇 */}
              <div><label className="block text-xs font-bold mb-1">المبلغ (ريال)</label><input type="text" inputMode="decimal" required placeholder="0.00" value={invoiceForm.amount} onChange={e => handleNumericInput(e.target.value, (val) => setInvoiceForm(p => ({ ...p, amount: val })))} className="w-full px-3 py-1.5 border rounded-lg text-sm bg-white" /></div>
              <div><label className="block text-xs font-bold mb-1">الملف</label><input type="file" accept="image/*,application/pdf" onChange={handleInvoiceFile} className="w-full text-xs" /></div>
              <button type="submit" disabled={uploading || !invoiceForm.file_url} className="bg-blue-600 text-white font-bold py-1.5 rounded-lg text-sm">+ تسجيل</button>
            </form>
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-sm text-right text-slate-500">
                <thead className="text-xs bg-slate-50 border-b">
                  <tr><th>رقم الفاتورة</th><th>المبلغ</th><th>المرفق</th><th>الإجراء</th></tr>
                </thead>
                <tbody className="divide-y">
                  {invoices.length === 0 ? <tr><td colSpan={4} className="text-center py-6 text-xs">لا توجد فواتير.</td></tr> : invoices.map(i => (
                    <tr key={i.id}>
                      <td className="px-4 py-3 font-bold">{i.invoice_number}</td><td className="px-4 py-3 font-bold text-emerald-600">{Number(i.amount).toLocaleString('ar-SA')} ريال</td>
                      <td>{i.file_url ? <a href={i.file_url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 font-bold hover:underline">📄 عرض</a> : 'لا يوجد'}</td>
                      <td className="px-4 py-3"><button type="button" onClick={async () => { if(confirm('حذف؟')) { await deleteInvoice(i.id); loadTabData(); } }} className="text-red-500 text-xs font-bold">حذف</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};