"use client";

import Link from "next/link";
import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  Flag,
  Star,
  Bell,
  LogOut,
  Menu,
  Search,
  ChevronDown,
  Settings,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#f5f5f7] min-h-screen">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 h-screen w-[270px] bg-[#3F0D97] text-white hidden lg:flex flex-col z-50">
        {/* LOGO */}
        <div className="px-8 pt-8">
          <h1 className="text-[20px] font-bold text-center">
            Learn X Change
          </h1>

          <p className="text-[15px] text-gray-300 text-center">
            Admin Panel
          </p>
        </div>

        {/* NAV */}
        <div className="mt-10 flex flex-col gap-1 px-4">
          <Link
            href="/dashboard"
            className=" hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px] font-medium"
          >
            <LayoutDashboard size={29} />
            Dashboard
          </Link>

          <Link
            href="/dashboard/users"
            className="hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px]"
          >
            <Users size={29} />
            Users
          </Link>

          <Link
            href="/dashboard/courses"
            className="hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px]"
          >
            <BookOpen size={29} />
            Courses
          </Link>

          <Link
            href="/dashboard/payments"
            className="hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px]"
          >
            <CreditCard size={29} />
            Payments
          </Link>

          <Link
            href="/dashboard/reports"
            className="hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px]"
          >
            <Flag size={29} />
            Reports
          </Link>

          <Link
            href="/dashboard/reviews"
            className="hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px]"
          >
            <Star size={29} />
            Reviews
          </Link>

          <Link
            href="/dashboard/notifications"
            className="hover:bg-[#7C3AED] h-[49px] rounded-2xl flex items-center gap-4 px-5 text-[20px]"
          >
            <Bell size={29} />
            Notifications
          </Link>
        </div>

        {/* LOGOUT */}
        <div className="mt-auto px-4 pb-8">
          <button className="h-[45px] w-full rounded-2xl flex items-center gap-4 px-5 text-[20px]">
            <LogOut size={29} />
            Log Out
          </button>
        </div>
      </aside>

      {/* HEADER */}
      <header className="fixed top-0 right-0 left-0 lg:left-[270px] h-[82px] bg-white border-b border-gray-200 z-40 flex items-center justify-between px-6">
        {/* LEFT */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            <Menu size={30} />
          </button>

          <div className="hidden md:flex items-center border border-gray-300 bg-[#FAFAFA] rounded-md h-[48px] w-[300px] px-4">
            <Search className="text-gray-400" size={18} />

            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent outline-none ml-3 w-full text-[14px]"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <Bell size={20} className="text-gray-500" />

          <div className="w-[42px] h-[42px] rounded-full bg-gray-300"></div>

          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-[18px]">
              Admin
            </h2>

            <ChevronDown size={18} />
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {open && (
        <div className="fixed top-[82px] left-0 w-full bg-[#3F0D97] text-white z-50 flex flex-col p-5 gap-5 lg:hidden">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/users">Users</Link>
          <Link href="/dashboard/courses">Courses</Link>
          <Link href="/dashboard/payments">Payments</Link>
          <Link href="/dashboard/reports">Reports</Link>
          <Link href="/dashboard/reviews">Reviews</Link>
          <Link href="/dashboard/notifications">
            Notifications
          </Link>
        </div>
      )}

      {/* CONTENT */}
      <main className="pt-[100px] lg:ml-[270px] px-6 pb-8">
        {children}
      </main>
    </div>
  );
}