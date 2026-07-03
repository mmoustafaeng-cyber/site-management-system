"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Warehouse,
  Wallet,
  FileText,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "لوحة التحكم",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "الموظفون",
    href: "/employees",
    icon: Users,
  },
  {
    title: "المشاريع",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    title: "المخزن",
    href: "/warehouse",
    icon: Warehouse,
  },
  {
    title: "المصروفات",
    href: "/expenses",
    icon: Wallet,
  },
  {
    title: "التقارير",
    href: "/reports",
    icon: FileText,
  },
  {
    title: "الإعدادات",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white flex flex-col">

      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">
          Site Manager
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Management System
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menu.map((item) => {

          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                active
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />

              <span>{item.title}</span>
            </Link>
          );
        })}

      </nav>

      <div className="border-t border-slate-700 p-5">

        <p className="text-sm text-slate-400">
          Logged in as
        </p>

        <h3 className="font-semibold mt-1">
          Mohammed
        </h3>

      </div>

    </aside>
  );
}