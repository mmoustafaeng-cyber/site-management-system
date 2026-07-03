import { supabase } from "@/lib/supabase/supabase";

// ======================================================
// 1. واجهات نظام العُهد والمصاريف (Petty Cash Interfaces)
// ======================================================

export interface AdvanceInput {
  project_id: string;
  employee_id: string; // المهندس المسؤول
  amount: number;
  advance_date: string;
  purpose: string;
  status?: 'open' | 'settled';
}
export interface ProjectAdvance extends AdvanceInput {
  id: string;
  created_at: string;
  employees?: { full_name: string } | null; // لجلب اسم المهندس
}

export interface ExpenseInput {
  project_id: string;
  employee_id: string;
  advance_id?: string | null; // مربوطة بعهدة معينة (اختياري)
  expense_number?: string | null;
  amount: number;
  description: string;
  file_url?: string | null;
  expense_date: string;
}
export interface ProjectExpense extends ExpenseInput {
  id: string;
  created_at: string;
  employees?: { full_name: string } | null;
}

// ======================================================
// 2. واجهات مقاولي الباطن (Subcontractors Interfaces)
// ======================================================

export interface SubcontractorInput {
  name: string;
  commercial_register?: string | null;
  phone_number?: string | null;
  email?: string | null;
}
export interface Subcontractor extends SubcontractorInput {
  id: string;
  created_at: string;
}

export interface SubcontractorContractInput {
  project_id: string;
  subcontractor_id: string;
  contract_number: string;
  total_amount: number;
  scope_of_work?: string | null;
  start_date?: string | null;
  end_date?: string | null;
}
export interface SubcontractorContract extends SubcontractorContractInput {
  id: string;
  created_at: string;
  subcontractors?: { name: string } | null; // لجلب اسم الشركة المقاولة
}

// ======================================================
// 3. دوال العُهد والمصاريف (Petty Cash Functions)
// ======================================================

export async function getProjectAdvances(projectId: string): Promise<ProjectAdvance[]> {
  const { data, error } = await supabase
    .from("project_advances")
    .select(`*, employees:employee_id (full_name)`)
    .eq("project_id", projectId)
    .order("advance_date", { ascending: false });
  if (error) throw new Error(error.message);
  return data as unknown as ProjectAdvance[];
}

export async function createAdvance(advanceData: AdvanceInput): Promise<ProjectAdvance> {
  const { data, error } = await supabase.from("project_advances").insert([advanceData]).select().single();
  if (error) throw new Error(error.message);
  return data as ProjectAdvance;
}

export async function updateAdvanceStatus(id: string, status: 'open' | 'settled'): Promise<void> {
  const { error } = await supabase.from("project_advances").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function getProjectExpenses(projectId: string): Promise<ProjectExpense[]> {
  const { data, error } = await supabase
    .from("project_expenses")
    .select(`*, employees:employee_id (full_name)`)
    .eq("project_id", projectId)
    .order("expense_date", { ascending: false });
  if (error) throw new Error(error.message);
  return data as unknown as ProjectExpense[];
}

export async function createExpense(expenseData: ExpenseInput): Promise<ProjectExpense> {
  const { data, error } = await supabase.from("project_expenses").insert([expenseData]).select().single();
  if (error) throw new Error(error.message);
  return data as ProjectExpense;
}

// دالة الرفع السحابي لفواتير المصاريف النثرية للموقع
export async function uploadExpenseFile(file: File, projectCode: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${projectCode}/expense_${Date.now()}.` + fileExt;
  const { error } = await supabase.storage.from('expenses').upload(fileName, file);
  if (error) throw new Error(`خطأ رفع فاتورة المصروف: ${error.message}`);
  const { data } = supabase.storage.from('expenses').getPublicUrl(fileName);
  return data.publicUrl;
}

// ======================================================
// 4. دوال مقاولي الباطن وعقودهم (Subcontractors Functions)
// ======================================================

export async function getSubcontractors(): Promise<Subcontractor[]> {
  const { data, error } = await supabase.from("subcontractors").select("*").order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return data as Subcontractor[];
}

export async function createSubcontractor(scData: SubcontractorInput): Promise<Subcontractor> {
  const { data, error } = await supabase.from("subcontractors").insert([scData]).select().single();
  if (error) throw new Error(error.message);
  return data as Subcontractor;
}

export async function getProjectSubcontractorContracts(projectId: string): Promise<SubcontractorContract[]> {
  const { data, error } = await supabase
    .from("subcontractor_contracts")
    .select(`*, subcontractors:subcontractor_id (name)`)
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data as unknown as SubcontractorContract[];
}

export async function createSubcontractorContract(contractData: SubcontractorContractInput): Promise<SubcontractorContract> {
  const { data, error } = await supabase.from("subcontractor_contracts").insert([contractData]).select().single();
  if (error) throw new Error(error.message);
  return data as SubcontractorContract;
}