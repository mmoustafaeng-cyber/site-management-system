import React, { useState, useEffect } from 'react';
import type { Project, ProjectLetter } from '../types/project-erp';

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

const IconFileText = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

interface ProjectLettersTabProps {
  project: Project;
  showToast: (message: string, type?: 'success' | 'error') => void;
  getProjectLetters: (projectId: string) => Promise<ProjectLetter[]>;
  createLetter: (letter: any) => Promise<ProjectLetter>;
  deleteLetter: (id: string) => Promise<void>;
  uploadLetterFile: (file: File, projectCode: string) => Promise<string>;
}

// ======================================================
// 2. مكوّن تبويب الخطابات المستقل والخفيف
// ======================================================

export const ProjectLettersTab: React.FC<ProjectLettersTabProps> = ({
  project,
  showToast,
  getProjectLetters,
  createLetter,
  deleteLetter,
  uploadLetterFile
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const [letters, setLetters] = useState<ProjectLetter[]>([]);

  const [letterForm, setLetterForm] = useState({
    letter_name: '',
    letter_number: '',
    letter_type: 'outgoing' as 'outgoing' | 'incoming',
    pdf_url: ''
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getProjectLetters(project.id);
      setLetters(data);
    } catch (err: any) {
      showToast(err.message || 'حدث خطأ أثناء تحميل سجل الخطابات والمراسلات', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [project.id]);

  // رفع وثيقة الخطاب المرفق سحابياً (اختياري)
  const handleLetterFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const url = await uploadLetterFile(file, project.project_code);
      setLetterForm(prev => ({ ...prev, pdf_url: url }));
      showToast('تم رفع الخطاب سحابياً وحفظ المرفق بنجاح', 'success');
    } catch (err: any) {
      showToast(err.message || 'فشل رفع وثيقة الخطاب', 'error');
    } finally {
      setUploading(false);
    }
  };

  // إرسال وتوثيق الخطاب بالسيستم
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!letterForm.letter_name || !letterForm.letter_number) return;

    try {
      await createLetter({
        project_id: project.id,
        letter_name: letterForm.letter_name,
        letter_number: letterForm.letter_number,
        letter_type: letterForm.letter_type,
        pdf_url: letterForm.pdf_url
      });
      showToast('تم توثيق وإصدار الخطاب بنجاح بالسيستم', 'success');
      setLetterForm({
        letter_name: '',
        letter_number: '',
        letter_type: 'outgoing',
        pdf_url: ''
      });
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل تسجيل الخطاب في السجلات', 'error');
    }
  };

  // حذف الخطاب من السجلات
  const handleDelete = async (id: string) => {
    try {
      await deleteLetter(id);
      showToast('تم حذف الخطاب بنجاح من الأرشيف', 'success');
      loadData();
    } catch (err: any) {
      showToast(err.message || 'فشل حذف الخطاب', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* استمارة تسجيل وتوثيق خطاب جديد */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 bg-white p-5 rounded-2xl border border-gray-100 items-end shadow-sm text-right">
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">موضوع ومسمى الخطاب</label>
          <input 
            type="text" 
            required 
            placeholder="مثال: إذن مباشرة صب" 
            value={letterForm.letter_name} 
            onChange={e => setLetterForm({...letterForm, letter_name: e.target.value})} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">رقم الصادر / الوارد المرجعي</label>
          <input 
            type="text" 
            required 
            placeholder="مثال: BYN-1004" 
            value={letterForm.letter_number} 
            onChange={e => setLetterForm({...letterForm, letter_number: e.target.value})} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">اتجاه المعاملة</label>
          <select 
            value={letterForm.letter_type} 
            onChange={e => setLetterForm({...letterForm, letter_type: e.target.value as any})} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800 font-bold"
          >
            <option value="outgoing">صادر للمالك ↗️</option>
            <option value="incoming">وارد للموقع ↘️</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 text-slate-700">ملف PDF المرفق (اختياري)</label>
          <input 
            type="file" 
            accept="application/pdf" 
            onChange={handleLetterFileChange} 
            className="w-full text-xs text-slate-500" 
          />
        </div>
        <button 
          type="submit" 
          disabled={uploading} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 w-full disabled:opacity-50"
        >
          <IconPlus className="w-4 h-4" />
          <span>{uploading ? 'جاري الرفع سحابياً...' : 'تسجيل وتوثيق المعاملة'}</span>
        </button>
      </form>

      {/* عرض الأرشيف والمخاطبات */}
      <div className="space-y-4 text-right">
        <h4 className="font-black text-slate-800 text-xs">✉️ الأرشيف التاريخي للخطابات الصادرة والواردة بالموقع</h4>
        {loading ? (
          <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <span>جاري تحميل الخطابات...</span>
          </div>
        ) : letters.length === 0 ? (
          <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">
            لا توجد مخاطبات أو مراسلات مسجلة في هذا الموقع حتى الآن.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
            {letters.map(l => (
              <div key={l.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                  <span>الرقم المرجعي: {l.letter_number}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold text-[9px] ${l.letter_type === 'outgoing' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-orange-50 text-orange-600 border border-orange-100'}`}>
                    {l.letter_type === 'outgoing' ? 'صادر ↗️' : 'وارد ↘️'}
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800 line-clamp-2 leading-relaxed">{l.letter_name}</h4>
                </div>
                <div className="pt-3 border-t flex justify-between items-center text-[10px] font-bold text-slate-400">
                  {l.pdf_url ? (
                    <a href={l.pdf_url} target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline flex items-center gap-1 text-[11px] transition-colors">
                      <IconDownload className="w-3.5 h-3.5" />
                      <span>تحميل مستند الـ PDF</span>
                    </a>
                  ) : <span className="text-slate-300 italic">بدون مستند مرفق</span>}
                  <button 
                    type="button" 
                    onClick={() => handleDelete(l.id)} 
                    className="text-red-500 hover:text-red-700 hover:underline font-bold text-xs"
                  >
                    إلغاء المعاملة
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};