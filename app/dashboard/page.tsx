"use client";

import React, { useEffect, useState } from "react";
import { getDashboardStats, DashboardStats } from "@/services/dashboard.service";
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle2, DollarSign, Wallet } from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await getDashboardStats();
        setStats(data);
      } catch (err: any) {
        setError(err.message || "حدث خطأ أثناء تحميل الإحصائيات المجمعة");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-32 space-y-3">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-bold text-sm">جاري حساب الميزانيات والتدفقات المادية سحابياً...</p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-sm font-bold">
        {error || "فشل تحميل البيانات المالية للوحة القيادة"}
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-8 animate-fadeIn">
      {/* هيدر شاشة الإحصائيات */}
      <div className="border-b pb-5 border-gray-200 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">لوحة الإحصائيات والتحليلات العامة</h1>
          <p className="text-sm text-slate-500 mt-1">نظرة استراتيجية شاملة على ميزانيات المشاريع، المصاريف النثرية، وعقود مقاولي الباطن</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-blue-100">
          <BarChart3 className="w-4 h-4" />
          <span>تحديث فوري وتلقائي لقاعدة البيانات</span>
        </div>
      </div>

      {/* ==========================================
          1. بطاقات الـ KPI الرئيسية الملونة
          ========================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* المحفظة 1: إجمالي قيمة المحفظة العقارية والمشاريع */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400">إجمالي قيم المشاريع المبرمة</p>
            <h3 className="text-2xl font-black text-slate-900">{Number(stats.totalBudget).toLocaleString('ar-SA')} ريال</h3>
            <p className="text-[10px] text-blue-600 font-medium">موزعة على {stats.totalProjects} مشاريع نشطة</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* المحفظة 2: إجمالي الصرف الفعلي في كل المواقع */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400">إجمالي المدفوعات والمصاريف حتى الآن</p>
            <h3 className="text-2xl font-black text-orange-600">{Number(stats.totalSpent).toLocaleString('ar-SA')} ريال</h3>
            <p className="text-[10px] text-slate-500 font-medium">تشمل النثريات، الموردين، ومقاولي الباطن</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* المحفظة 3: صافي الوفر والمتبقي في خزينة الشركة */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all duration-300">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400">الوفر المالي والصافي المتبقي بالشركة</p>
            <h3 className="text-2xl font-black text-emerald-600">{Number(stats.remainingCompanyBudget).toLocaleString('ar-SA')} ريال</h3>
            <p className="text-[10px] text-emerald-600 font-medium">مؤشر أمان مستقر للتدفق المالي للشركة</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
            <Wallet className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* ==========================================
          2. شاشات التقدم الرسومية الفردية للمشاريع
          ========================================== */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-slate-900">📊 الموقف المالي الدقيق والوفر لكل مشروع وموقع على حدة</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {stats.projectStats.map((proj) => {
            // حساب نسبة الاستهلاك الفعلية للميزانية
            const percent = proj.budget > 0 ? Math.min(100, Math.round((proj.totalSpent / proj.budget) * 100)) : 0;
            
            // تحديد لون الشريط الذكي بناء على النسبة لمنع الخطورة المالية
            const getBarColor = (p: number) => {
              if (p > 85) return "bg-red-500";
              if (p > 60) return "bg-amber-500";
              return "bg-blue-600";
            };

            return (
              <div key={proj.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 hover:border-blue-200 transition-colors">
                {/* رأس كارت المشروع */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{proj.project_code}</span>
                    <h4 className="font-bold text-slate-900 mt-1 text-base">{proj.name}</h4>
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 font-bold">نسبة استهلاك الميزانية</p>
                    <span className={`text-sm font-black ${percent > 85 ? 'text-red-600' : 'text-blue-600'}`}>{percent}%</span>
                  </div>
                </div>

                {/* شريط التحميل المرئي الفخم المصمم بـ Tailwind */}
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${getBarColor(percent)} transition-all duration-500`} style={{ width: `${percent}%` }}></div>
                </div>

                {/* البيانات المالية المفصلة تحت شريط التقدم */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t text-center">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400">الميزانية الإجمالية</p>
                    <p className="text-xs font-black text-slate-900 mt-0.5">{Number(proj.budget).toLocaleString('ar-SA')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400">إجمالي ما تم صرفه</p>
                    <p className="text-xs font-black text-slate-700 mt-0.5">{Number(proj.totalSpent).toLocaleString('ar-SA')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400">الوفر / المتبقي</p>
                    <p className={`text-xs font-black mt-0.5 ${proj.remaining < 0 ? 'text-red-600' : 'text-emerald-600'}`}>{Number(proj.remaining).toLocaleString('ar-SA')}</p>
                  </div>
                </div>

                {/* إحصائيات بنود الصرف الفردية الصغيرة */}
                <div className="text-[10px] font-medium text-slate-400 flex justify-between pt-1">
                  <span>💸 نثريات: {Number(proj.totalExpenses).toLocaleString('ar-SA')}</span>
                  <span>📦 موردين: {Number(proj.totalInvoices).toLocaleString('ar-SA')}</span>
                  <span>🏗️ مقاولين: {Number(proj.totalContracts).toLocaleString('ar-SA')}</span>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}