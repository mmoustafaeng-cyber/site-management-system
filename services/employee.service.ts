import { supabase } from "@/lib/supabase/supabase";

// ==========================================
// 1. الواجهات الخاصة بالموظفين (Employee Interfaces)
// ==========================================
export interface EmployeeInput {
  employee_code: string;
  full_name: string;
  job_title: string;
  department?: string | null;
  phone_number?: string | null;
  email?: string | null;
  national_id: string;
  bank_account?: string | null;
  base_salary: number;
  hire_date: string;
  status?: 'active' | 'suspended' | 'resigned';
  national_id_image_url?: string | null;
  bank_file_url?: string | null;
  contract_file_url?: string | null;
  current_project_id?: string | null; // ✨ تم إضافة الحقل هنا برمجياً لحل مشكلة الـ TypeScript تماماً
}

export interface Employee extends EmployeeInput {
  id: string;
  created_at: string;
  updated_at: string;
}

// ==========================================
// 2. دوال التحكم بالموظفين (CRUD)
// ==========================================

/**
 * جلب جميع الموظفين من الشركة
 */
export async function getEmployees(): Promise<Employee[]> {
  const { data, error } = await supabase
    .from("employees")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`حدث خطأ أثناء جلب الموظفين: ${error.message}`);
  return data as Employee[];
}

/**
 * إضافة موظف جديد
 */
export async function createEmployee(employeeData: EmployeeInput): Promise<Employee> {
  const { data, error } = await supabase
    .from("employees")
    .insert([employeeData])
    .select()
    .single();

  if (error) throw new Error(`حدث خطأ أثناء إضافة الموظف: ${error.message}`);
  return data as Employee;
}

/**
 * تحديث بيانات موظف حالي
 */
export async function updateEmployee(id: string, updatedData: Partial<EmployeeInput>): Promise<Employee> {
  const { data, error } = await supabase
    .from("employees")
    .update(updatedData)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(`حدث خطأ أثناء تحديث بيانات الموظف: ${error.message}`);
  return data as Employee;
}

/**
 * حذف موظف نهائياً من النظام
 */
export async function deleteEmployee(id: string): Promise<boolean> {
  const { error } = await supabase
    .from("employees")
    .delete()
    .eq("id", id);

  if (error) throw new Error(`حدث خطأ أثناء حذف الموظف: ${error.message}`);
  return true;
}

// ==========================================
// 3. الدوال الخاصة بربط الموظفين بالمشاريع والمواقع
// ==========================================

/**
 * جلب قائمة الموظفين المعينين في مشروع محدد حالياً
 */
export async function getEmployeesByProject(projectId: string): Promise<Employee[]> {
  const { data, error } = await supabase
    .from("employees")
    .select("*")
    .eq("current_project_id", projectId)
    .order("full_name", { ascending: true });

  if (error) throw new Error(`خطأ أثناء جلب فريق العمل: ${error.message}`);
  return data as Employee[];
}

/**
 * تعيين موظف في مشروع محدد أو إزالته (بتمرير null)
 */
export async function assignEmployeeToProject(employeeId: string, projectId: string | null): Promise<boolean> {
  const { error } = await supabase
    .from("employees")
    .update({ current_project_id: projectId })
    .eq("id", employeeId);

  if (error) throw new Error(`خطأ أثناء تحديث موقع الموظف: ${error.message}`);
  return true;
}

// ==========================================
// 4. دالة الرفع السحابي لملفات الموظف (Storage)
// ==========================================
export async function uploadEmployeeFile(
  file: File, 
  bucketFolder: string, 
  employeeCode: string
): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${employeeCode}/${bucketFolder}_${Date.now()}.` + fileExt;

  const { error } = await supabase.storage
    .from('employees')
    .upload(fileName, file);

  if (error) {
    throw new Error(`خطأ أثناء رفع الملف إلى السيرفر: ${error.message}`);
  }

  const { data: publicUrlData } = supabase.storage
    .from('employees')
    .getPublicUrl(fileName);

  return publicUrlData.publicUrl;
}