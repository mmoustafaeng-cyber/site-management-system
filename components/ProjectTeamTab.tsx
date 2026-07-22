import React, { useState, useEffect } from 'react';
import type { Project, Employee } from '@/types/project-erp';

// تعريف الأيقونات محلياً لضمان سرعة وتأمين التجميع في اللوحة (Canvas) دون أخطاء مسارات
const IconUser = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconPlus = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconTrash = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

interface ProjectTeamTabProps {
  project: Project;
  showToast: (message: string, type?: 'success' | 'error') => void;
  setConfirmModal: (modal: { message: string; onConfirm: () => void } | null) => void;
  // تمرير دوال جلب البيانات كـ Props لتسهيل الصيانة وتحقيق أعلى معايير الاستقلالية البرمجية ومنع أخطاء التجميع
  getEmployees: () => Promise<Employee[]>;
  getEmployeesByProject: (projectId: string) => Promise<Employee[]>;
  assignEmployeeToProject: (employeeId: string, projectId: string | null) => Promise<void>;
}

export const ProjectTeamTab: React.FC<ProjectTeamTabProps> = ({
  project,
  showToast,
  setConfirmModal,
  getEmployees,
  getEmployeesByProject,
  assignEmployeeToProject
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [teamEmployees, setTeamEmployees] = useState<Employee[]>([]);
  const [allCompanyEmployees, setAllCompanyEmployees] = useState<Employee[]>([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('');

  // تحميل بيانات الفريق والموظفين المتاحين للتعيين
  const loadTeamData = async () => {
    try {
      setLoading(true);
      const allEmployees = await getEmployees();
      const team = await getEmployeesByProject(project.id);
      
      setTeamEmployees(team);
      // تصفية الموظفين لعرض من هم ليسوا في هذا المشروع حالياً
      setAllCompanyEmployees(allEmployees.filter(emp => emp.current_project_id !== project.id));
    } catch (err: any) {
      showToast(err.message || 'حدث خطأ أثناء تحميل بيانات الفريق', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeamData();
  }, [project.id]);

  // تعيين موظف جديد في الموقع
  const handleAssignEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployeeId) return;
    try {
      await assignEmployeeToProject(selectedEmployeeId, project.id);
      showToast('تم تعيين الموظف بنجاح بالموقع سحابياً', 'success');
      setSelectedEmployeeId('');
      loadTeamData();
    } catch (err: any) {
      showToast(err.message || 'فشل تعيين الموظف', 'error');
    }
  };

  // سحب موظف من الموقع مع تأكيد مخصص
  const handleRemoveEmployee = (id: string) => {
    setConfirmModal({
      message: 'هل ترغب بالتأكيد في سحب هذا الموظف من الموقع؟',
      onConfirm: async () => {
        try {
          await assignEmployeeToProject(id, null);
          showToast('تم سحب الموظف من الموقع بنجاح', 'success');
          loadTeamData();
        } catch (err: any) {
          showToast(err.message || 'فشل سحب الموظف', 'error');
        }
        setConfirmModal(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* استمارة إضافة كادر جديد - متجاوبة */}
      <form onSubmit={handleAssignEmployee} className="flex flex-col sm:flex-row gap-3 bg-white p-4 lg:p-5 rounded-2xl border border-gray-100 items-end shadow-sm">
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">تعيين كادر جديد في موقع العمل</label>
          <select 
            value={selectedEmployeeId} 
            onChange={(e) => setSelectedEmployeeId(e.target.value)} 
            className="w-full px-4 py-2.5 border rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-blue-500 text-slate-800"
          >
            <option value="">-- اختر موظفاً من طاقم الشركة --</option>
            {allCompanyEmployees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.full_name} | {emp.job_title}</option>
            ))}
          </select>
        </div>
        <button 
          type="submit" 
          disabled={loading || !selectedEmployeeId} 
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <IconPlus className="w-4 h-4" />
          <span>ضم للموقع</span>
        </button>
      </form>

      {/* عرض الموظفين في شبكة كروت منسقة للموبايل والكمبيوتر */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm text-xs font-bold">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <span>جاري تحميل طاقم العمل...</span>
        </div>
      ) : teamEmployees.length === 0 ? (
        <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-gray-100 shadow-sm animate-fadeIn">
          <IconUser className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-xs font-bold">لا يوجد موظفين معينين في موقع هذا المشروع حالياً.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 animate-fadeIn">
          {teamEmployees.map(emp => (
            <div key={emp.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all duration-300 relative">
              {/* ترويسة الكارت */}
              <div className="h-16 bg-gradient-to-l from-slate-900 to-slate-800 p-4">
                <span className="text-[10px] font-bold bg-white/10 text-white px-2 py-0.5 rounded">
                  {emp.employee_code}
                </span>
              </div>

              {/* محتوى الكارت */}
              <div className="p-5 text-center space-y-3 -mt-8 flex-1 flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 border-4 border-white text-white flex items-center justify-center shadow-md text-sm font-black">
                  {emp.full_name ? emp.full_name.charAt(0) : 'م'}
                </div>
                <div>
                  <h4 className="font-black text-slate-800 text-xs line-clamp-1">{emp.full_name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{emp.job_title}</p>
                </div>
              </div>

              {/* ذيل الكارت والإجراءات */}
              <div className="px-4 py-2.5 bg-slate-50/50 border-t border-gray-100 flex justify-end">
                <button 
                  type="button" 
                  onClick={() => handleRemoveEmployee(emp.id)} 
                  className="text-rose-600 hover:text-rose-900 font-bold text-[11px] flex items-center gap-1 transition-colors"
                >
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