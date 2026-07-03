import React, { useState, useEffect } from "react";
import { EmployeeInput, Employee } from "@/services/employee.service";

interface EmployeeFormProps {
  initialData?: Employee | null;
  onSubmit: (data: EmployeeInput) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const [employeeCode, setEmployeeCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [baseSalary, setBaseSalary] = useState(""); // ✨ تم تحويلها لنص للكتابة المحاسبية الحرة
  const [hireDate, setHireDate] = useState(new Date().toISOString().split("T")[0]);
  const [status, setStatus] = useState<"active" | "suspended" | "resigned">("active");

  useEffect(() => {
    if (initialData) {
      setEmployeeCode(initialData.employee_code);
      setFullName(initialData.full_name);
      setJobTitle(initialData.job_title);
      setDepartment(initialData.department || "");
      setPhoneNumber(initialData.phone_number || "");
      setEmail(initialData.email || "");
      setNationalId(initialData.national_id);
      setBankAccount(initialData.bank_account || "");
      setBaseSalary(initialData.base_salary ? initialData.base_salary.toString() : "");
      setHireDate(initialData.hire_date);
      setStatus(initialData.status || "active");
    }
  }, [initialData]);

  // دالة منع الحروف وقبول الأرقام والفواصل العشرية فقط للرواتب
  const handleNumericInput = (value: string) => {
    if (/^\d*\.?\d*$/.test(value)) {
      setBaseSalary(value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      employee_code: employeeCode,
      full_name: fullName,
      job_title: jobTitle,
      department: department || null,
      phone_number: phoneNumber || null,
      email: email || null,
      national_id: nationalId,
      bank_account: bankAccount || null,
      base_salary: Number(baseSalary) || 0, // ✨ تحويل آمن إلى رقم لمحرك التايب سكريبت وقاعدة البيانات
      hire_date: hireDate,
      status,
    });
  };

  return (
    <form onSubmit={handleSubmit} dir="rtl" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      <h3 className="text-lg font-black text-slate-900 mb-2">
        {initialData ? "📝 تعديل ملف الموظف الحالي" : "👥 تسجيل وإدراج كادر وظيفي جديد بالشركة"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">كود الموظف / الرقم الوظيفي</label>
          <input type="text" required value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="EMP-102" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">الاسم رباعي (باللغة العربية)</label>
          <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="احمد محمد العتيبي" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">المسمى الوظيفي الإداري</label>
          <input type="text" required value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="مهندس موقع / مراقب مدني" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">القسم</label>
          <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="إدارة المشاريع / الحسابات" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">رقم الهوية الوطنية / الإقامة</label>
          <input type="text" required value={nationalId} onChange={(e) => setNationalId(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="1029384756" />
        </div>
        <div>
          {/* 👇 تعديل حقل الراتب الأساسي إلى حقل نصي محاسبي ذكي 👇 */}
          <label className="block text-xs font-bold text-slate-700 mb-1">الراتب الشهري الأساسي (ريال)</label>
          <input type="text" inputMode="decimal" required value={baseSalary} onChange={(e) => handleNumericInput(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm bg-white font-bold text-slate-900" placeholder="اكتب راتب الموظف الصافي مباشرة" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">رقم الحساب البنكي (IBAN)</label>
          <input type="text" value={bankAccount} onChange={(e) => setBankAccount(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm font-mono text-left" placeholder="SA03 0000 0000..." dir="ltr" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">رقم الجوال الفعال</label>
          <input type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="0500000000" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني الرسمي</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" placeholder="emp@company.com" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">تاريخ مباشرة التعيين</label>
          <input type="date" required value={hireDate} onChange={(e) => setHireDate(e.target.value)} className="w-full px-4 py-2 border rounded-xl text-sm" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1">موقف الموظف الحالي من العمل</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full px-4 py-2 border rounded-xl text-sm bg-white">
            <option value="active">🟢 على رأس العمل (نشط)</option>
            <option value="suspended">🟡 موقوف مؤقتاً عن العمل</option>
            <option value="resigned">🔴 مستقيل / منتهي التعاقد</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-3 border-t">
        <button type="button" onClick={onCancel} className="px-5 py-2 border border-gray-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-gray-50">إلغاء</button>
        <button type="submit" disabled={isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 disabled:opacity-50">{isLoading ? "جاري التوثيق..." : "حفظ بيانات الموظف"}</button>
      </div>
    </form>
  );
};