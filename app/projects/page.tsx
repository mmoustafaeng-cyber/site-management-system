"use client";

import React, { useEffect, useState } from "react";
import { ProjectTable } from "@/components/ProjectTable";
import { ProjectForm } from "@/components/ProjectForm";
import { ProjectDetailsTabs } from "@/components/ProjectDetailsTabs"; // استيراد التبويبات الجديدة
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  Project,
  ProjectInput,
} from "@/services/project.service";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [formLoading, setFormLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // حالة جديدة لتتبع هل المستخدم يتصفح بنود مشروع معين حالياً أم لا
  const [viewingProject, setViewingProject] = useState<Project | null>(null);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setErrorMessage(null);
      const data = await getProjects();
      setProjects(data);
      setFilteredProjects(data);
    } catch (error: any) {
      setErrorMessage(error.message || "حدث خطأ غير متوقع أثناء تحميل المشاريع");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    let result = projects;

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (proj) =>
          proj.name.toLowerCase().includes(query) ||
          proj.project_code.toLowerCase().includes(query) ||
          proj.client_name.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((proj) => proj.status === statusFilter);
    }

    setFilteredProjects(result);
  }, [searchQuery, statusFilter, projects]);

  const handleFormSubmit = async (data: ProjectInput) => {
    try {
      setFormLoading(true);
      setErrorMessage(null);

      if (selectedProject) {
        await updateProject(selectedProject.id, data);
        alert("تم تحديث بيانات المشروع بنجاح");
      } else {
        await createProject(data);
        alert("تم إنشاء المشروع الجديد بنجاح");
      }

      setIsFormOpen(false);
      setSelectedProject(null);
      loadProjects();
    } catch (error: any) {
      setErrorMessage(error.message || "حدث خطأ أثناء حفظ بيانات المشروع");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditClick = (project: Project) => {
    setSelectedProject(project);
    setIsFormOpen(true);
  };

  const handleDeleteClick = async (id: string) => {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذا المشروع نهائياً من النظام؟")) {
      try {
        setLoading(true);
        await deleteProject(id);
        alert("تم حذف المشروع بنجاح");
        loadProjects();
      } catch (error: any) {
        setErrorMessage(error.message || "حدث خطأ أثناء حذف المشروع");
        setLoading(false);
      }
    }
  };

  return (
    <div dir="rtl" className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* إذا كان المستخدم يتصفح بنود مشروع، نعرض شاشة التبويبات الفرعية فقط */}
      {viewingProject ? (
        <ProjectDetailsTabs 
          project={viewingProject} 
          onBack={() => {
            setViewingProject(null);
            loadProjects(); // إعادة تحميل القائمة للتحديث الإجمالي إن لزم الأمر
          }} 
        />
      ) : (
        <>
          {/* رأس الصفحة العادي والمشاريع */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-5 border-gray-200">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إدارة المشاريع</h1>
              <p className="text-sm text-gray-500 mt-1">تخطيط، متابعة، وتعيين المدراء لمشاريع ومواقع الشركة</p>
            </div>
            
            {!isFormOpen && (
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setIsFormOpen(true);
                }}
                className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
              >
                <span>+ إنشاء مشروع جديد</span>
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
              <ProjectForm
                initialData={selectedProject}
                onSubmit={handleFormSubmit}
                onCancel={() => {
                  setIsFormOpen(false);
                  setSelectedProject(null);
                }}
                isLoading={formLoading}
              />
            </div>
          ) : (
            <>
              {/* شريط البحث والفلترة */}
              <div className="flex flex-col md:flex-row gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="ابحث باسم المشروع، الكود، أو اسم العميل..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-right text-sm"
                  />
                </div>
                <div className="w-full md:w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-right text-sm bg-white"
                  >
                    <option value="all">كل حالات المشاريع</option>
                    <option value="planning">تخطيط</option>
                    <option value="active">نشط ومستمر</option>
                    <option value="suspended">متوقف مؤقتاً</option>
                    <option value="completed">مكتمل ومسلّم</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="flex flex-col justify-center items-center py-20 space-y-3">
                  <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-gray-500 font-medium text-sm">جاري جلب المشاريع من السيرفر السحابي...</p>
                </div>
              ) : (
                <ProjectTable
                  projects={filteredProjects}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  onViewDetails={(proj) => setViewingProject(proj)} // تمرير الدالة للجدول
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}