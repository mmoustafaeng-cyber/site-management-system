// ملف مخصص لتعريف هياكل البيانات المشتركة في النظام بالكامل

export interface Project {
  id: string;
  project_code: string;
  name: string;
  client_name: string;
  budget: number;
  status: 'planning' | 'active' | 'suspended' | 'completed';
  start_date?: string;
  end_date?: string;
  project_manager_id?: string | null;
  employees?: { full_name: string } | null;
}

export interface Employee {
  id: string;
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
  status: 'active' | 'suspended' | 'resigned';
  current_project_id?: string | null;
}

export interface ProjectCertificate {
  id: string;
  project_id: string;
  certificate_number: string;
  type: 'labor' | 'materials' | 'subcontractor';
  date_from: string;
  date_to: string;
  status: 'under_signing' | 'uploaded_to_platform' | 'approved_achievement' | 'disbursement_order' | 'payment_order' | 'under_transfer' | 'transferred';
  amount_before_tax: number;
  tax_amount: number;
  total_amount: number;
}

export interface ProjectLetter {
  id: string;
  project_id: string;
  letter_name: string;
  letter_number: string;
  letter_type: 'outgoing' | 'incoming';
  pdf_url: string;
}

export interface ProjectInvoice {
  id: string;
  project_id: string;
  invoice_number: string;
  amount: number;
  file_url: string;
}

export interface ProjectAdvance {
  id: string;
  project_id: string;
  employee_id: string;
  amount: number;
  advance_date: string;
  purpose: string;
  status: 'open' | 'settled';
  created_at: string;
  employees?: { full_name: string } | null;
}

export interface ExpenseInput {
  project_id: string;
  employee_id: string;
  advance_id?: string | null;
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

export interface Subcontractor {
  id: string;
  name: string;
  commercial_register?: string | null;
  phone_number?: string | null;
  email?: string | null;
}

export interface SubcontractorContract {
  id: string;
  project_id: string;
  subcontractor_id: string;
  contract_number: string;
  total_amount: number;
  scope_of_work?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  created_at: string;
  subcontractors?: { name: string } | null;
}