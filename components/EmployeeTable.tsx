import React, { useState } from 'react';
import { Employee } from '@/services/employee.service';

// مكوّنات أيقونات SVG داخلية فائقة الأداء ومدمجة بالكامل لحل مشكلة التحميل
const IconUser = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconIdCard = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <line x1="7" y1="8" x2="17" y2="8" />
    <line x1="7" y1="12" x2="13" y2="12" />
    <line x1="7" y1="16" x2="15" y2="16" />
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

const IconPhone = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconMail = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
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

const IconCreditCard = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);

const IconDollar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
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

interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void | Promise<void>;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({ employees, onEdit, onDelete }) => {
  // حالات للتحكم في شاشة التفاصيل المنبثقة (Modal)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'active':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">نشط</span>;
      case 'suspended':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">موقوف مؤقتاً</span>;
      case 'resigned':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">مستقيل</span>;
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

  // فتح بروفايل الموظف
  const handleOpenDetails = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  // إغلاق البروفايل
  const handleCloseDetails = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };

  return (
    <div dir="rtl" className="w-full">
      {employees.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm animate-fadeIn">
          <IconUser className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-sm font-bold">لا يوجد موظفين مسجلين حالياً في نظام الشركة.</p>
        </div>
      ) : (
        /* 👇 شبكة الكروت التعريفية الـ Grid 👇 */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {employees.map((employee) => (
            <div key={employee.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all duration-300">
              
              {/* الجزء العلوي الملون للبطاقة */}
              <div className="h-20 bg-gradient-to-l from-slate-900 to-slate-800 p-4 flex justify-between items-start">
                <span className="text-[10px] font-bold bg-white/10 text-white px-2 py-0.5 rounded">
                  {employee.employee_code}
                </span>
              </div>

              {/* محتوى البطاقة الشخصي */}
              <div className="p-6 text-center space-y-4 -mt-10 flex-1 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 border-4 border-white text-white flex items-center justify-center shadow-md">
                  <span className="text-xl font-black">{employee.full_name ? employee.full_name.charAt(0) : 'م'}</span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-black text-slate-800 text-base">{employee.full_name}</h4>
                  <p className="text-xs font-bold text-slate-400">{employee.job_title}</p>
                </div>

                {/* زر التفاصيل الرئيسي الفخم */}
                <button
                  type="button"
                  onClick={() => handleOpenDetails(employee)}
                  className="w-full py-2 bg-blue-50 text-blue-600 font-bold rounded-xl text-xs hover:bg-blue-600 hover:text-white transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <IconEye className="w-4 h-4" />
                  <span>تفاصيل الملف 🔍</span>
                </button>
              </div>

              {/* أزرار الحذف والتعديل الفرعية في ذيل الكارت */}
              <div className="px-6 py-3.5 bg-slate-50/50 border-t border-gray-100 flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={() => onEdit(employee)}
                  className="text-indigo-600 hover:text-indigo-900 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <IconEdit className="w-3.5 h-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(employee.id)}
                  className="text-rose-600 hover:text-rose-900 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <IconTrash className="w-3.5 h-3.5" />
                  <span>حذف الكادر</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ======================================================
          👇 شاشة التفاصيل والبروفايل الكامل المنبثقة (Modal) 👇
          ====================================================== */}
      {isModalOpen && selectedEmployee && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
            
            {/* رأس البروفايل */}
            <div className="bg-gradient-to-l from-slate-900 to-slate-800 p-6 text-white relative">
              <button 
                onClick={handleCloseDetails} 
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <IconX className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-4 mt-2">
                <div className="w-16 h-16 rounded-2xl bg-white text-slate-900 font-black flex items-center justify-center text-2xl shadow-lg">
                  {selectedEmployee.full_name ? selectedEmployee.full_name.charAt(0) : 'م'}
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-blue-300 bg-white/10 px-2 py-0.5 rounded">
                    {selectedEmployee.employee_code}
                  </span>
                  <h3 className="text-lg font-black">{selectedEmployee.full_name}</h3>
                  <p className="text-xs text-slate-300">{selectedEmployee.job_title}</p>
                </div>
              </div>
            </div>

            {/* محتوى بيانات الموظف المجمع في شبكة رسومية مريحة جداً */}
            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-4">
                
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconBuilding className="w-3.5 h-3.5 text-blue-500" />
                    <span>القسم الإداري</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{selectedEmployee.department || 'غير محدد'}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconDollar className="w-3.5 h-3.5 text-emerald-500" />
                    <span>الراتب الأساسي</span>
                  </div>
                  <p className="text-xs font-black text-emerald-700">{Number(selectedEmployee.base_salary).toLocaleString('ar-SA')} ريال</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1 col-span-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconIdCard className="w-3.5 h-3.5 text-indigo-500" />
                    <span>رقم الهوية الوطنية / الإقامة</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 font-mono">{selectedEmployee.national_id}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1 col-span-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconCreditCard className="w-3.5 h-3.5 text-purple-500" />
                    <span>الحساب البنكي (IBAN)</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 font-mono">{selectedEmployee.bank_account || 'لم يسجل بعد'}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconPhone className="w-3.5 h-3.5 text-blue-500" />
                    <span>رقم الجوال</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 font-mono">{selectedEmployee.phone_number || '—'}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconCalendar className="w-3.5 h-3.5 text-orange-500" />
                    <span>تاريخ التعيين</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800">{formatDate(selectedEmployee.hire_date)}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/50 space-y-1 col-span-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <IconMail className="w-3.5 h-3.5 text-slate-500" />
                    <span>البريد الإلكتروني الرسمي</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 font-mono">{selectedEmployee.email || '—'}</p>
                </div>

              </div>

              {/* ذيل بروفايل التفاصيل لموقف العمل */}
              <div className="pt-4 border-t flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400">حالة مباشرة العمل:</span>
                {getStatusBadge(selectedEmployee.status)}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};