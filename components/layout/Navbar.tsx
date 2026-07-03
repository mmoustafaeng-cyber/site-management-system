"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">

      {/* Search */}

      <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-2 w-96">

        <Search size={18} className="text-gray-500" />

        <input
          type="text"
          placeholder="ابحث..."
          className="bg-transparent outline-none w-full"
        />

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-6">

        <button className="relative">

          <Bell size={22} />

          <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
            3
          </span>

        </button>

        <div className="flex items-center gap-3">

          <UserCircle size={38} />

          <div>

            <p className="font-semibold">
              Mohammed
            </p>

            <p className="text-sm text-gray-500">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}