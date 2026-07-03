"use client";

import React, { useEffect, useState } from "react";
import { EmployeeTable } from "@/components/EmployeeTable";
import { EmployeeForm } from "@/components/EmployeeForm";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  Employee,
  EmployeeInput,
} from "@/services/employee.service";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [formLoading, setFormLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setErrorMessage(null);
      const data = await getEmployees();
      setEmployees(data);
    } catch (error: any) {
      setErrorMessage(error.message || "حدث خطأ غير متوقع أثناء تحميل الموظفين");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleFormSubmit = async (data: EmployeeInput) => {
    try {
      setFormLoading(true);
      setErrorMessage(null);

      if (selectedEmployee) {
        await updateEmployee(selectedEmployee.id, data);
        alert("تم تحديث بيانات الموظف بنجاح");
      } else {
        await createEmployee(data);
        alert("تم إضافة الموظف الجديد بنجاح");
      }

      setIsFormOpen(false);
      setSelectedEmployee(null);
      loadEmployees();
    } catch (error: any) {
      setErrorMessage(error.message || "حدث خطأ أثناء حفظ البيانات");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  };

  const handleDeleteClick = async (id: string) => {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذا الموظف نهائياً من النظام؟")) {
      try {
        setLoading(true);
        await deleteEmployee(id);
        alert("تم حذف الموظف بنجاح");
        loadEmployees();
      } catch (error: any) {
        setErrorMessage(error.message || "حدث خطأ أثناء حذف الموظف");
        setLoading(false);
      }
    }
  };

  return (
    <div dir="rtl" className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-5 border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الموظفين</h1>
          <p className="text-sm text-gray-500 mt-1">إضافة، تعديل، ومتابعة سجلات الموظفين بالشركة</p>
        </div>
        
        {!isFormOpen && (
          <button
            onClick={() => {
              setSelectedEmployee(null);
              setIsFormOpen(true);
            }}
            className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <span>+ إضافة موظف جديد</span>
          </button>
        )}
      </div>

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-md text-sm font-medium">
          {errorMessage}
        </div>
      )}

      {isFormOpen ? (
        <div className="max-w-4xl mx-auto">
          <EmployeeForm
            initialData={selectedEmployee}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setIsFormOpen(false);
              setSelectedEmployee(null);
            }}
            isLoading={formLoading}
          />
        </div>
      ) : loading ? (
        <div className="flex flex-col justify-center items-center py-20 space-y-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium text-sm">جاري جلب البيانات من قاعدة البيانات...</p>
        </div>
      ) : (
        <EmployeeTable
          employees={employees}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      )}
    </div>
  );
}