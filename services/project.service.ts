import { supabase } from "@/lib/supabase/supabase";

// ==========================================
// 1. الواجهات الخاصة بالمشاريع (Project Interfaces)
// ==========================================
export interface ProjectInput {
  project_code: string;
  name: string;
  client_name: string;
  project_manager_id?: string | null;
  budget: number;
  start_date?: string;
  end_date?: string;
  status?: 'planning' | 'active' | 'suspended' | 'completed';
}

export interface Project extends ProjectInput {
  id: string;
  created_at: string;
  updated_at: string;
  employees?: {
    full_name: string;
  } | null;
}

// ==========================================
// 2. الواجهات الجديدة للبنود الفرعية
// ==========================================

// المستخلصات
export interface CertificateInput {
  project_id: string;
  certificate_number: string;
  type: 'labor' | 'materials' | 'subcontractor';
  date_from: string;
  date_to: string;
  status: 'under_signing' | 'uploaded_to_platform' | 'approved_achievement' | 'disbursement_order' | 'payment_order' | 'under_transfer' | 'transferred';
}
export interface ProjectCertificate extends CertificateInput {
  id: string;
  created_at: string;
}

// الخطابات
export interface LetterInput {
  project_id: string;
  letter_name: string;
  letter_number: string;
  letter_type: 'outgoing' | 'incoming';
  pdf_url?: string | null;
}
export interface ProjectLetter extends LetterInput {
  id: string;
  created_at: string;
}

// الفواتير
export interface InvoiceInput {
  project_id: string;
  invoice_number: string;
  amount: number;
  file_url?: string | null;
}
export interface ProjectInvoice extends InvoiceInput {
  id: string;
  created_at: string;
}

// ==========================================
// 3. دوال التحكم بالمشاريع الرئيسية
// ==========================================
export async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from("projects")
    .select(`*, employees:project_manager_id (full_name)`)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`حدث خطأ أثناء جلب المشاريع: ${error.message}`);
  return data as unknown as Project[];
}

export async function createProject(projectData: ProjectInput): Promise<Project> {
  const { data, error } = await supabase.from("projects").insert([projectData]).select().single();
  if (error) throw new Error(`حدث خطأ أثناء إضافة المشروع: ${error.message}`);
  return data as Project;
}

export async function updateProject(id: string, updatedData: Partial<ProjectInput>): Promise<Project> {
  const { data, error } = await supabase.from("projects").update(updatedData).eq("id", id).select().single();
  if (error) throw new Error(`حدث خطأ أثناء تحديث المشروع: ${error.message}`);
  return data as Project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(`حدث خطأ أثناء حذف المشروع: ${error.message}`);
  return true;
}

// ==========================================
// 4. خدمات المستخلصات الشهرية (Certificates)
// ==========================================
export async function getProjectCertificates(projectId: string): Promise<ProjectCertificate[]> {
  const { data, error } = await supabase.from("project_certificates").select("*").eq("project_id", projectId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data as ProjectCertificate[];
}

export async function createCertificate(data: CertificateInput): Promise<ProjectCertificate> {
  const { data: res, error } = await supabase.from("project_certificates").insert([data]).select().single();
  if (error) throw new Error(error.message);
  return res as ProjectCertificate;
}

export async function updateCertificate(id: string, updatedData: Partial<CertificateInput>): Promise<ProjectCertificate> {
  const { data: res, error } = await supabase.from("project_certificates").update(updatedData).eq("id", id).select().single();
  if (error) throw new Error(error.message);
  return res as ProjectCertificate;
}

export async function deleteCertificate(id: string): Promise<boolean> {
  const { error } = await supabase.from("project_certificates").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return true;
}

// ==========================================
// 5. خدمات الخطابات الصادرة والواردة (Letters)
// ==========================================
export async function getProjectLetters(projectId: string): Promise<ProjectLetter[]> {
  const { data, error } = await supabase.from("project_letters").select("*").eq("project_id", projectId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data as ProjectLetter[];
}

export async function createLetter(data: LetterInput): Promise<ProjectLetter> {
  const { data: res, error } = await supabase.from("project_letters").insert([data]).select().single();
  if (error) throw new Error(error.message);
  return res as ProjectLetter;
}

export async function deleteLetter(id: string): Promise<boolean> {
  const { error } = await supabase.from("project_letters").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return true;
}

// دالة رفع ملف الخطاب الـ PDF
export async function uploadLetterFile(file: File, projectCode: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${projectCode}/letter_${Date.now()}.` + fileExt;
  const { error } = await supabase.storage.from('letters').upload(fileName, file);
  if (error) throw new Error(`خطأ أثناء رفع الخطاب: ${error.message}`);
  const { data } = supabase.storage.from('letters').getPublicUrl(fileName);
  return data.publicUrl;
}

// ==========================================
// 6. خدمات فواتير المشتريات (Invoices)
// ==========================================
export async function getProjectInvoices(projectId: string): Promise<ProjectInvoice[]> {
  const { data, error } = await supabase.from("project_invoices").select("*").eq("project_id", projectId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data as ProjectInvoice[];
}

export async function createInvoice(data: InvoiceInput): Promise<ProjectInvoice> {
  const { data: res, error } = await supabase.from("project_invoices").insert([data]).select().single();
  if (error) throw new Error(error.message);
  return res as ProjectInvoice;
}

export async function deleteInvoice(id: string): Promise<boolean> {
  const { error } = await supabase.from("project_invoices").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return true;
}

// دالة رفع ملف الفاتورة (صورة أو PDF)
export async function uploadInvoiceFile(file: File, projectCode: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${projectCode}/invoice_${Date.now()}.` + fileExt;
  const { error } = await supabase.storage.from('invoices').upload(fileName, file);
  if (error) throw new Error(`خطأ أثناء رفع الفاتورة: ${error.message}`);
  const { data } = supabase.storage.from('invoices').getPublicUrl(fileName);
  return data.publicUrl;
}