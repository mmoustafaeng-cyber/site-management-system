"use client";

import React, { useState, useEffect } from 'react';

// مكوّن محلي بديل لـ Link متوافق مع بيئة المعاينة والـ Next.js معاً دون الحاجة لاستيراد خارجي
const Link = ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: any }) => (
  <a href={href} {...props}>
    {children}
  </a>
);

// مكوّنات أيقونات SVG داخلية آمنة ومستقرة تماماً
const IconBuilding = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="22" x2="9" y2="16" />
    <path d="M9 16h6v6" />
    <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M12 6h.01M12 10h.01" />
  </svg>
);

const IconUsers = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconBriefcase = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const IconDashboard = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="7" height="9" />
    <rect x="14" y="3" width="7" height="5" />
    <rect x="14" y="12" width="7" height="9" />
    <rect x="3" y="16" width="7" height="5" />
  </svg>
);

const IconLock = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const IconEye = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const MASTER_PASSWORD = '123456';

  useEffect(() => {
    const savedSession = localStorage.getItem('erp_session');
    if (savedSession === 'active_logged_in') {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (password === MASTER_PASSWORD) {
      setIsLoggedIn(true);
      if (rememberMe) {
        localStorage.setItem('erp_session', 'active_logged_in');
      }
    } else {
      setLoginError('الرقم السري المدخل غير صحيح! يرجى إعادة المحاولة.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    if (confirm('هل ترغب في تسجيل الخروج وتأمين النظام؟')) {
      localStorage.removeItem('erp_session');
      setIsLoggedIn(false);
      setPassword('');
    }
  };

  if (isLoggedIn === null) {
    return (
      <html lang="ar" dir="rtl">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <script src="https://cdn.tailwindcss.com"></script>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet" />
        </head>
        <body className="bg-slate-950 flex items-center justify-center min-h-screen text-white" style={{ fontFamily: "'Tajawal', sans-serif" }}>
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </body>
      </html>
    );
  }

  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* تضمين Tailwind CSS وخط تجول مباشرة لحل مشاكل التجميع */}
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-50/50 text-slate-800 antialiased" style={{ fontFamily: "'Tajawal', sans-serif" }}>
        
        {!isLoggedIn ? (
          /* ======================================================
              🔒 بوابة الدخول الآمنة للفريق الإداري والمهندسين 🔒
             ====================================================== */
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-900 p-4">
            <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-8 rounded-3xl shadow-2xl space-y-8 text-center relative overflow-hidden">
              
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="space-y-4">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-500 flex items-center justify-center shadow-lg">
                  <IconLock className="w-8 h-8 animate-pulse" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-black text-white">بوابة الدخول الآمنة</h2>
                  <p className="text-xs text-slate-400">يرجى كتابة رمز المرور لتخطي التشفير والوصول للـ ERP</p>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-5 text-right">
                
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300">الرمز السري للدخول</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••" 
                      dir="ltr"
                      className="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 font-mono tracking-widest text-center"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      <IconEye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={rememberMe} 
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-800 bg-slate-950 text-blue-500 focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer"
                    />
                    <span>تذكر هذا الجهاز</span>
                  </label>
                  <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/10">
                    الرمز للتجربة: 123456
                  </span>
                </div>

                {loginError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs font-bold text-center">
                    {loginError}
                  </div>
                )}

                <button 
                  type="submit" 
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold rounded-xl text-sm transition-all duration-150 shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                >
                  <span>فتح الملف المستندي والـ ERP</span>
                </button>

              </form>

              <div className="text-[10px] text-slate-500 font-medium">
                بنيان للحلول العقارية والمقاولات © 2026
              </div>

            </div>
          </div>
        ) : (
          /* ======================================================
              🏗️ لوحة تحكم الـ ERP بعد تخطي حاجز التشفير بنجاح 🏗️
             ====================================================== */
          <div className="flex h-screen overflow-hidden">
            
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between border-l border-slate-800 shadow-xl z-20">
              <div>
                
                <div className="h-20 flex items-center justify-center px-4 border-b border-slate-800 bg-slate-950/60">
                  <img 
                    src="/logo.png" 
                    alt="شعار الشركة" 
                    className="h-12 w-auto object-contain hover:scale-105 transition-transform duration-300 drop-shadow-md" 
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div id="fallback-logo" className="text-white font-black text-lg tracking-wider flex items-center gap-2">
                    <IconBuilding className="w-6 h-6 text-blue-500" />
                    <span>بنيان ERP</span>
                  </div>
                </div>
                
                <nav className="p-4 space-y-2 mt-2">
                  <Link 
                    href="/dashboard" 
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-[-4px] transition-all duration-200 group"
                  >
                    <IconDashboard className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                    <span>لوحة الإحصائيات العامة</span>
                  </Link>

                  <Link 
                    href="/" 
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-[-4px] transition-all duration-200 group"
                  >
                    <IconUsers className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                    <span>إدارة الموظفين</span>
                  </Link>
                  
                  <Link 
                    href="/projects" 
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-[-4px] transition-all duration-200 group"
                  >
                    <IconBriefcase className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                    <span>إدارة المشاريع والمواقع</span>
                  </Link>
                </nav>
              </div>

              <div className="p-4 border-t border-slate-800 space-y-3">
                <button
                  onClick={handleLogout}
                  className="w-full py-2 px-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <span>🔐 قفل وتسجيل خروج</span>
                </button>
                <div className="text-center text-[10px] text-slate-500 font-medium">
                  إصدار النظام v1.4.0
                </div>
              </div>
            </aside>

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
              <header className="h-16 bg-white border-b border-gray-200/80 flex items-center justify-between px-8 shadow-sm z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">اتصال آمن ومحمي سحابياً</span>
                </div>
                
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">المهندس المسؤول</p>
                    <p className="text-[10px] text-slate-400 text-right">مدير النظام</p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center shadow-sm">م</div>
                </div>
              </header>

              <main className="flex-1 overflow-y-auto p-8 bg-slate-50/60">
                <div className="max-w-7xl mx-auto space-y-6">
                  {children}
                </div>
              </main>
            </div>

          </div>
        )}
        
      </body>
    </html>
  );
}