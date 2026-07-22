import React, { useState, useEffect } from 'react';
import type { Project, ProjectInvoice } from '../types/project-erp';

// ======================================================
// 1. تعريف الأيقونات محلياً لضمان سرعة وتأمين الـ Build سحابياً ومحلياً
// ======================================================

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

interface ProjectInvoicesTabProps {
  project: Project;
  showToast: (message: string, type?: 'success' | 'error') => void;
  getProjectInvoices: (projectId: string) => Promise<ProjectInvoice[]>;
  createInvoice: (inv: any) => Promise<ProjectInvoice>;
  deleteInvoice: (id: string) => Promise<void>;
  uploadInvoiceFile: (file: File, projectCode: string) => Promise<string>;
}

// ======================================================
// 2. مكوّن تبويب فواتير المشتريات المستقل والخفيف
// ======================================================

export const ProjectInvoicesTab: React.FC<ProjectInvoicesTabProps> = ({
  project,
  showToast,
  getProjectInvoices,
  createInvoice,
  deleteInvoice,
  uploadInvoiceFile
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const [invoices, setInvoices] = useState<ProjectInvoice[]>([]);

  const [invoiceForm, setInvoiceForm] = useState({
    invoice_number: '',
    amount: '',
    file_url: ''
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
      const data = await getProjectInvoices(project.id);
      setInvoices(data);
    } catch (err: any) {
      showToast(err.message || 'حدث خطأ أثناء تحميل سجل الفواتير والمشتريات', 'error');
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

  // رفع مستند الفاتورة سحابياً (اختياري)
  const handleInvoiceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const url = await uploadInvoiceFile(file, project.project_code);
      setInvoiceForm(prev => ({ ...prev, file_url: url }));
      showToast('تم رفع مستند الفاتورة بنجاح سحابياً', 'success');
    } catch (err: any) {
      showToast(err.message || 'فشل رفع مستند الفاتورة', 'error');
    } finally {
      setUploading(false);
    }
  };

  // تسجيل فاتورة الموقع بالكامل
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceForm.invoice_number || !invoiceForm.amount) return;

    const parsedAmount = parseFloat(invoiceForm.amount);
    const finalAmount = isNaN(parsedAmount) ? 0 : parsedAmount;

    try {
      await createInvoice({
        project_id: project.id,
        invoice_number: invoiceForm.invoice_number,
        amount: finalAmount,
        file_url: invoiceForm.file_url
      });
      showToast('تم تسجيل فاتورة الموقع بنجاح', 'success');
      setInvoiceForm({
        invoice_number: '',
        amount: '',
        file_url: ''
      });
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل تسجيل الفاتورة في السجلات', 'error');
    }
  };

  // إلغاء وحذف الفاتورة
  const handleDelete = async (id: string) => {
    try {
      await deleteInvoice(id);
      showToast('تم حذف وإلغاء الفاتورة بنجاح', 'success');
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل حذف الفاتورة', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* استمارة تسجيل وتوثيق فاتورة موقع جديدة */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-white p-5 rounded-2xl border border-gray-100 items-end shadow-sm text-right">
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">رقم الفاتورة</label>
          <input 
            type="text" 
            required 
            placeholder="مثال: FT-8801" 
            value={invoiceForm.invoice_number} 
            onChange={e => setInvoiceForm({...invoiceForm, invoice_number: e.target.value})} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">المبلغ الإجمالي للفاتورة (ريال)</label>
          <input 
            type="text" 
            inputMode="decimal"
            required 
            placeholder="0.00" 
            value={invoiceForm.amount} 
            onChange={e => handleNumericInput(e.target.value, (val) => setInvoiceForm({...invoiceForm, amount: val}))} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 font-bold focus:outline-none focus:border-blue-500 text-slate-800" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">مرفق الفاتورة/صورة أو PDF (اختياري)</label>
          <input 
            type="file" 
            accept="image/*,application/pdf" 
            onChange={handleInvoiceFileChange} 
            className="w-full text-xs text-slate-500" 
          />
        </div>
        <button 
          type="submit" 
          disabled={uploading} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 w-full disabled:opacity-50"
        >
          <IconPlus className="w-4 h-4" />
          <span>{uploading ? 'جاري الرفع سحابياً...' : 'تسجيل فاتورة جديدة'}</span>
        </button>
      </form>

      {/* سجل الفواتير والمشتريات الإجمالية */}
      <div className="space-y-4 text-right">
        <h4 className="font-black text-slate-800 text-xs">📦 سجل فواتير المشتريات الإجمالية لموقع المشروع</h4>
        {loading ? (
          <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <span>جاري تحميل فواتير الموقع...</span>
          </div>
        ) : invoices.length === 0 ? (
          <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">
            لا توجد فواتير إجمالية مسجلة لهذا الموقع بعد.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
            {invoices.map(i => {
              const invoiceAmount = getFormattedAmount(i.amount);
              return (
                <div key={i.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3 flex flex-col justify-between hover:shadow-md transition-shadow relative">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>فاتورة توريد: {i.invoice_number}</span>
                    <span className="bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold text-[9px] border border-emerald-100">مشتريات موقع</span>
                  </div>
                  <div>
                    <h4 className="text-base lg:text-lg font-black text-emerald-700">
                      {invoiceAmount.toLocaleString('ar-SA')} ريال
                    </h4>
                  </div>
                  <div className="pt-3 border-t flex justify-between items-center text-xs font-bold text-slate-400">
                    {i.file_url ? (
                      <a href={i.file_url} target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline flex items-center gap-1 text-[11px] transition-colors">
                        <IconDownload className="w-3.5 h-3.5" />
                        <span>تحميل وثيقة الفاتورة</span>
                      </a>
                    ) : <span className="text-slate-300 italic">بدون مستند مرفق</span>}
                    <button 
                      type="button" 
                      onClick={() => handleDelete(i.id)} 
                      className="text-red-500 hover:text-red-700 hover:underline text-xs font-bold"
                    >
                      إلغاء الفاتورة
                    </button>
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