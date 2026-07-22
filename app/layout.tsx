// app/layout.tsx
import React from 'react';

export const metadata = {
  title: 'بنيان ERP - نظام إدارة المشاريع',
  description: 'نظام إدارة المشاريع والعهد والكوادر البشرية',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* يمكنك إضافة أي مكتبات خطوط أو روابط CDN عامة هنا */}
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet" />
        <style>{`body { font-family: 'Tajawal', sans-serif; }`}</style>
      </head>
      <body className="bg-gray-50 text-slate-800 antialiased">
        {/* هنا يتم رندر كافة الصفحات والمخططات الفرعية مثل لوحة التحكم */}
        {children}
      </body>
    </html>
  );
}