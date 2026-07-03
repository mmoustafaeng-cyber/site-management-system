import React, { useState, useEffect } from "react";
import { ProjectInput, Project } from "@/services/project.service";
import { getEmployees, Employee } from "@/services/employee.service";

interface ProjectFormProps {
  initialData?: Project | null;
  onSubmit: (data: ProjectInput) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const [projectCode, setProjectCode] = useState("");
  const [name, setName] = useState("");
  const [clientName, setClientName] = useState("");
  const [projectManagerId, setProjectManagerId] = useState("");
  const [budget, setBudget] = useState(""); // ✨ تم تحويلها إلى النص لتمكين الكتابة الحرة
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<"planning" | "active" | "suspended" | "completed">("planning");

  const [managers, setManagers] = useState<Employee[]>([]);

  useEffect(() => {
    // جلب قائمة الموظفين لاختيار مدير المشروع
    getEmployees().then(setManagers).catch(console.error);

    if (initialData) {
      setProjectCode(initialData.project_code);
      setName(initialData.name);
      setClientName(initialData.client_name);
      setProjectManagerId(initialData.project_manager_id || "");
      setBudget(initialData.budget ? initialData.budget.toString() : "");
      setStartDate(initialData.start_date || "");
      setEndDate(initialData.end_date || "");
      setStatus(initialData.status || "planning");
    }
  }, [initialData]);

  // دالة منع الحروف وقبول الأرقام والفواصل العشرية فقط
  const handleNumericInput = (value: string) => {
    if (/^\d*\.?\d*$/.test(value)) {
      setBudget(value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      project_code: projectCode,
      name,
      client_name: clientName,
      project_manager_id: projectManagerId || null,
      budget: Number(budget) || 0, // ✨ يتم تحويلها لرقم بأمان هنا قبل الإرسال للسيرفر
      start_date: startDate || undefined,
      end_date: endDate || undefined,
      status,
    });
  };

  return (
    <form onSubmit={handleSubmit} dir="rtl" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      <h3 className="text-lg font-black text-slate-900 mb-2">
        {initialData ? "📝 تعديل بيانات المشروع الحالي" : "🏗️ تسجيل مشروع وموقع إنشائي جديد"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">كود المشروع / الموقع</label>
          <input type="text" required value={projectCode} onChange={(e) => setProjectCode(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="PRJ-2026" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">اسم المشروع</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="مشروع برج المرجان" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">اسم العميل (المالك)</label>
          <input type="text" required value={clientName} onChange={(e) => setClientName(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="شركة الإعمار العقارية" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">تعيين مدير المشروع</label>
          <select value={projectManagerId} onChange={(e) => setProjectManagerId(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm bg-white">
            <option value="">-- اختار مهندس / مدير للموقع --</option>
            {managers.map((emp) => (
              <option key={emp.id} value={emp.id}>{emp.full_name} ({emp.job_title})</option>
            ))}
          </select>
        </div>
        <div>
          {/* 👇 تعديل حقل ميزانية المشروع إلى نص حر محاسبي 👇 */}
          <label className="block text-xs font-bold text-slate-700 mb-1">قيمة الميزانية المرصودة للمشروع (ريال)</label>
          <input type="text" inputMode="decimal" required value={budget} onChange={(e) => handleNumericInput(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm bg-white font-bold text-slate-900" placeholder="اكتب القيمة المالية مباشرة بدون أسهم" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">حالة العمل بالموقع</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full px-4 py-2 border rounded-xl text-sm bg-white">
            <option value="planning">📋 تحت التخطيط والدراسة</option>
            <option value="active">🟢 موقع نشط ومستمر</option>
            <option value="suspended">🟡 متوقف مؤقتاً</option>
            <option value="completed">🟣 مكتمل ومسلم ابتدائياً</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">تاريخ المباشرة / البدء</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">التاريخ المتوقع للتسليم</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-3 border-t">
        <button type="button" onClick={onCancel} className="px-5 py-2 border border-gray-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-gray-50">إلغاء</button>
        <button type="submit" disabled={isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 disabled:opacity-50">{isLoading ? "جاري الحفظ السحابي..." : "حفظ المشروع رسمياً"}</button>
      </div>
    </form>
  );
};