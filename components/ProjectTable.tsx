import React, { useState } from 'react';
import { Project } from '@/services/project.service';

// مكوّنات أيقونات SVG داخلية فائقة الأداء ومدمجة بالكامل لحل مشكلة التحميل
const IconBriefcase = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const IconBuilding = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="22" x2="9" y2="16" />
    <path d="M9 16h6v6" />
    <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M12 6h.01M12 10h.01" />
  </svg>
);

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

const IconCalendar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const IconX = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconEye = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const IconEdit = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const IconTrash = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const IconFolder = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    <path d="M2 10h20" />
  </svg>
);

interface ProjectTableProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void | Promise<void>;
  onViewDetails: (project: Project) => void;
}

export const ProjectTable: React.FC<ProjectTableProps> = ({ projects, onEdit, onDelete, onViewDetails }) => {
  // حالات التحكم في شاشة التفاصيل المنبثقة (Modal)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'planning':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">تخطيط ودراسة</span>;
      case 'active':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">نشط ومستمر</span>;
      case 'suspended':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">متوقف مؤقتاً</span>;
      case 'completed':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">مكتمل ومسلم</span>;
      default:
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">غير محدد</span>;
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // فتح نافذة تفاصيل المشروع
  const handleOpenDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // إغلاق النافذة
  const handleCloseDetails = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div dir="rtl" className="w-full">
      {projects.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm animate-fadeIn">
          <IconBriefcase className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-sm font-bold">لا توجد مشاريع مسجلة حالياً في النظام.</p>
        </div>
      ) : (
        /* 👇 شبكة كروت المشاريع الفخمة الـ Grid 👇 */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all duration-300">
              
              {/* الجزء العلوي الملون للكارت */}
              <div className="h-20 bg-gradient-to-l from-slate-900 to-slate-800 p-4 flex justify-between items-start">
                <span className="text-[10px] font-bold bg-white/10 text-white px-2 py-0.5 rounded">
                  {project.project_code}
                </span>
                {getStatusBadge(project.status)}
              </div>

              {/* محتوى الكارت الرئيسي */}
              <div className="p-6 text-center space-y-4 -mt-10 flex-1 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 border-4 border-white text-white flex items-center justify-center shadow-md">
                  <IconBriefcase className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <h4 className="font-black text-slate-800 text-base line-clamp-1">{project.name}</h4>
                  <p className="text-xs font-bold text-slate-400 line-clamp-1">العميل: {project.client_name}</p>
                </div>

                {/* أزرار العمليات والتحكم */}
                <div className="w-full grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onViewDetails(project)}
                    className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-blue-500/10"
                  >
                    <IconFolder className="w-3.5 h-3.5" />
                    <span>إدارة البنود 📂</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenDetails(project)}
                    className="py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 border border-slate-200"
                  >
                    <IconEye className="w-3.5 h-3.5" />
                    <span>التفاصيل 🔍</span>
                  </button>
                </div>
              </div>

              {/* أزرار الحذف والتعديل الفرعية في ذيل الكارت */}
              <div className="px-6 py-3.5 bg-slate-50/50 border-t border-gray-100 flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={() => onEdit(project)}
                  className="text-indigo-600 hover:text-indigo-900 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <IconEdit className="w-3.5 h-3.5" />
                  <span>تعديل المشروع</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(project.id)}
                  className="text-rose-600 hover:text-rose-900 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <IconTrash className="w-3.5 h-3.5" />
                  <span>حذف الموقع</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* ======================================================
          👇 شاشة التفاصيل الشاملة للمشروع المنبثقة (Modal) 👇
          ====================================================== */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
            
            {/* رأس بروفايل المشروع */}
            <div className="bg-gradient-to-l from-slate-900 to-slate-800 p-6 text-white relative">
              <button 
                onClick={handleCloseDetails} 
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <IconX className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-4 mt-2">
                <div className="w-16 h-16 rounded-2xl bg-white text-slate-900 font-black flex items-center justify-center shadow-lg">
                  <IconBriefcase className="w-8 h-8 text-slate-800" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-blue-300 bg-white/10 px-2 py-0.5 rounded">
                    {selectedProject.project_code}
                  </span>
                  <h3 className="text-lg font-black line-clamp-1">{selectedProject.name}</h3>
                  <p className="text-xs text-slate-300">العميل المالك: {selectedProject.client_name}</p>
                </div>
              </div>
            </div>

            {/* محتوى بيانات المشروع المجمعة محاسبياً في شبكة رسومية مريحة جداً */}
            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-4 text-right">
                
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1 col-span-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconBuilding className="w-3.5 h-3.5 text-blue-500" />
                    <span>العميل (المالك والممول)</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{selectedProject.client_name}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1 col-span-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconDollar className="w-3.5 h-3.5 text-emerald-500" />
                    <span>الميزانية المرصودة للمشروع</span>
                  </div>
                  <p className="text-sm font-black text-emerald-700">{Number(selectedProject.budget).toLocaleString('ar-SA')} ريال سعودي</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1 col-span-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconUser className="w-3.5 h-3.5 text-indigo-500" />
                    <span>مدير المشروع المسؤول بالموقع</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">
                    {selectedProject.employees?.full_name ? (
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        {selectedProject.employees.full_name}
                      </span>
                    ) : (
                      <span className="text-slate-400 italic text-xs">لم يتم تعيين مدير مشروع بعد</span>
                    )}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconCalendar className="w-3.5 h-3.5 text-blue-500" />
                    <span>تاريخ المباشرة للبدء</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{formatDate(selectedProject.start_date)}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconCalendar className="w-3.5 h-3.5 text-orange-500" />
                    <span>التسليم المتوقع</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{formatDate(selectedProject.end_date)}</p>
                </div>

              </div>

              {/* ذيل بروفايل تفاصيل الموقف الإنشائي */}
              <div className="pt-4 border-t flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400">الموقف الإنشائي الحالي:</span>
                {getStatusBadge(selectedProject.status)}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};