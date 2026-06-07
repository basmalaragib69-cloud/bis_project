"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  // دي الـ State اللي بتتحكم في فتح وقفل القائمة في الموبايل
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/"); // إعادة التوجيه للصفحة الرئيسية
  };
  // const userStr = localStorage.getItem("user") : null;
  // const user = userStr ? JSON.parse(userStr) : null;
  

  return (
    <>
      {/* ========================================= */}
      {/* 1. Main Header                            */}
      {/* ========================================= */}
      <header className="w-full h-[90px] bg-[#F8F9FA] px-6 lg:px-8 flex items-center justify-between border-b border-gray-200/60 sticky top-0 z-40">
        
        {/* Left: Mobile Menu & Search */}
        <div className="flex items-center gap-4 lg:gap-6 flex-1">
          {/* زرار القائمة للموبايل */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden text-gray-500 text-2xl hover:text-gray-800 transition"
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className="relative w-full max-w-[450px] hidden sm:block">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input 
              type="text" 
              placeholder="Search for courses, teachers or skills..." 
              className="w-full h-[45px] rounded-full bg-white border border-gray-200 pl-11 pr-14 text-sm outline-none focus:border-[#602AEA] focus:ring-2 focus:ring-[#602AEA]/20 shadow-sm transition"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 w-[38px] h-[38px] rounded-full bg-[#602AEA] text-white flex items-center justify-center hover:bg-[#4E1FC3] transition shadow-md">
              <i className="fa-solid fa-magnifying-glass text-sm"></i>
            </button>
          </div>
        </div>

        {/* Right: Icons & Profile */}
        <div className="flex items-center gap-4 lg:gap-6">
          
          <div className="flex items-center gap-4 lg:gap-5 border-r border-gray-300 pr-4 lg:pr-6">
            <Link 
              href="/dashboardUser/message" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <button className="relative text-gray-500 hover:text-[#602AEA] transition text-lg lg:text-xl">
              <i className="fa-regular fa-comment-dots"></i>
              </button>
            </Link>

            <Link 
              href="/dashboardUser/notifications" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <button className="relative text-gray-500 hover:text-[#602AEA] transition text-lg lg:text-xl">
                <i className="fa-regular fa-bell"></i>
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#602AEA] flex items-center justify-center text-[9px] text-white font-bold border-2 border-[#F8F9FA]">6</span>
              </button>
            </Link>
            

          </div>

          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#602AEA] flex items-center justify-center text-white font-bold border-2 border-white shadow-sm text-sm lg:text-base shrink-0">
              a
            </div>
            <div className="hidden md:block">
              <h5 className="text-[#141033] text-sm font-bold">a</h5>
              <p className="text-gray-500 text-[11px] text-right">
                <i className="fa-solid fa-chevron-down ml-1"></i>
              </p>
            </div>
          </div>

        </div>
      </header>

      {/* ========================================= */}
      {/* 2. Mobile Menu Overlay                    */}
      {/* ========================================= */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#141033] flex flex-col lg:hidden overflow-y-auto">
          
          {/* Mobile Menu Header */}
          <div className="p-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#9D50FF] to-[#602AEA] flex items-center justify-center text-white text-xl font-bold shadow-lg">
                X
              </div>
              <h1 className="text-white text-lg font-bold tracking-wide">Learn X Change</h1>
            </div>
            
            {/* Close Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white/70 hover:text-white text-3xl w-10 h-10 flex items-center justify-center transition"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          {/* Mobile Menu Links */}
          <nav className="flex flex-col gap-2 p-6">
            <Link 
              href="/dashboardUser" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-4 px-4 py-3 bg-[#602AEA] text-white rounded-xl shadow-lg shadow-[#602AEA]/30 transition"
            >
              <i className="fa-solid fa-house w-5 text-center"></i>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>

            <Link href="/dashboardUser/my-courses" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-solid fa-book-open w-5 text-center"></i>
              <span className="text-sm font-medium">My Courses</span>
            </Link>

            <Link href="/dashboardUser/exploreCourses" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-solid fa-book-open w-5 text-center"></i>
              <span className="text-sm font-medium">Explore Courses</span>
            </Link>

            <Link href="/dashboardUser/teach" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-solid fa-chalkboard-user w-5 text-center"></i>
              <span className="text-sm font-medium">Teach (My Courses)</span>
            </Link>

            <Link href="/dashboardUser/exchange" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-solid fa-right-left w-5 text-center"></i>
              <span className="text-sm font-medium">Exchange</span>
            </Link>

            <Link href="/dashboardUser/message" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <div className="flex items-center gap-4">
                <i className="fa-regular fa-message w-5 text-center"></i>
                <span className="text-sm font-medium">Messages</span>
              </div>
            </Link>

            <Link href="/dashboardUser/notifications" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <div className="flex items-center gap-4">
                <i className="fa-regular fa-bell w-5 text-center"></i>
                <span className="text-sm font-medium">Notifications</span>
              </div>
            </Link>

            <Link href="/dashboardUser/calendar" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-regular fa-calendar w-5 text-center"></i>
              <span className="text-sm font-medium">Calendar</span>
            </Link>
            
            <Link href="/dashboardUser/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-regular fa-user w-5 text-center"></i>
              <span className="text-sm font-medium">Profile</span>
            </Link>

            <Link href="/dashboardUser/settings" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition">
              <i className="fa-solid fa-gear w-5 text-center"></i>
              <span className="text-sm font-medium">Settings</span>
            </Link>

            <button 
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3 mt-4 text-red-400 hover:text-red-300 hover:bg-white/5 rounded-xl transition w-full"
          >
            <i className="fa-solid fa-right-from-bracket w-5 text-center"></i>
            <span className="text-sm font-medium">Logout</span>
          </button>
          </nav>

        </div>
      )}
    </>
  );
}