import { supabase } from "@/lib/supabase/supabase";

export interface ProjectStat {
  id: string;
  name: string;
  project_code: string;
  budget: number;
  totalExpenses: number;
  totalInvoices: number;
  totalContracts: number;
  totalSpent: number;
  remaining: number;
  status: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalBudget: number;
  totalExpenses: number;
  totalInvoices: number;
  totalContracts: number;
  totalSpent: number;
  remainingCompanyBudget: number;
  projectStats: ProjectStat[];
}

/**
 * دالة جلب الإحصائيات المجمعة والمحسوبة سحابياً للموقع بالكامل
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  // 1. جلب المشاريع المسجلة
  const { data: projects, error: pError } = await supabase
    .from("projects")
    .select("id, name, project_code, budget, status");
  if (pError) throw new Error(`خطأ أثناء جلب المشاريع: ${pError.message}`);

  // 2. جلب المصاريف النثرية للمواقع
  const { data: expenses, error: eError } = await supabase
    .from("project_expenses")
    .select("project_id, amount");
  if (eError) throw new Error(`خطأ أثناء جلب المصاريف: ${eError.message}`);

  // 3. جلب فواتير المشتريات والموردين للمواقع
  const { data: invoices, error: iError } = await supabase
    .from("project_invoices")
    .select("project_id, amount");
  if (iError) throw new Error(`خطأ أثناء جلب الفواتير: ${iError.message}`);

  // 4. جلب عقود مقاولي الباطن
  const { data: contracts, error: cError } = await supabase
    .from("subcontractor_contracts")
    .select("project_id, total_amount");
  if (cError) throw new Error(`خطأ أثناء جلب عقود مقاولي الباطن: ${cError.message}`);

  const activeProjects = projects || [];
  const allExpenses = expenses || [];
  const allInvoices = invoices || [];
  const allContracts = contracts || [];

  let totalBudget = 0;
  let totalExpenses = 0;
  let totalInvoices = 0;
  let totalContracts = 0;

  // دمج وتحليل وتجميع الحسابات لكل مشروع على حدة
  const projectStats: ProjectStat[] = activeProjects.map((proj) => {
    const projBudget = Number(proj.budget) || 0;
    totalBudget += projBudget;

    // حساب إجمالي مصاريف المشروع النثرية (العهدة)
    const projExpenses = allExpenses
      .filter((e) => e.project_id === proj.id)
      .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    totalExpenses += projExpenses;

    // حساب إجمالي فواتير مشتريات الموقع
    const projInvoices = allInvoices
      .filter((i) => i.project_id === proj.id)
      .reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
    totalInvoices += projInvoices;

    // حساب إجمالي العقود المبرمة مع مقاولي الباطن في هذا الموقع
    const projContracts = allContracts
      .filter((c) => c.project_id === proj.id)
      .reduce((sum, c) => sum + (Number(c.total_amount) || 0), 0);
    totalContracts += projContracts;

    const totalSpent = projExpenses + projInvoices + projContracts;
    const remaining = projBudget - totalSpent;

    return {
      id: proj.id,
      name: proj.name,
      project_code: proj.project_code,
      budget: projBudget,
      totalExpenses: projExpenses,
      totalInvoices: projInvoices,
      totalContracts: projContracts,
      totalSpent,
      remaining,
      status: proj.status || "planning",
    };
  });

  const totalSpent = totalExpenses + totalInvoices + totalContracts;
  const remainingCompanyBudget = totalBudget - totalSpent;

  return {
    totalProjects: activeProjects.length,
    totalBudget,
    totalExpenses,
    totalInvoices,
    totalContracts,
    totalSpent,
    remainingCompanyBudget,
    projectStats,
  };
}