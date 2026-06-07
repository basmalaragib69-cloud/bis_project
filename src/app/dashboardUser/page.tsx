"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function DashboardUserPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // if userRole == admin
  // return admin dashboard
  

  // دالة للحصول على التحية المناسبة حسب الوقت
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  // دالة لتنسيق الألوان
  const getCardStyle = (color: string) => {
    const styles: any = {
      purple: "bg-purple-50 text-purple-500",
      green: "bg-green-50 text-green-500",
      orange: "bg-orange-50 text-orange-500",
      blue: "bg-blue-50 text-blue-500",
    };
    return styles[color] || "bg-gray-50 text-gray-500";
  };

  useEffect(() => {
    api.get("/user/dashboard")
      .then((res) => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center text-xl font-bold">Loading your dashboard...</div>;
  if (!data) return <div className="p-10 text-center text-xl text-red-500">No data available.</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      {/* Welcome Section */}
      <div className="grid grid-cols-1 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#141033] mb-2 flex items-center gap-2">
            {getGreeting()}! 👋
          </h1>
          <p className="text-gray-500 text-sm">
            You're currently learning <span className="font-bold text-[#141033]">{data.stats.enrolled_courses} courses</span> 
            and teaching <span className="font-bold text-[#141033]">{data.stats.teaching_courses} courses</span>.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Enrolled Courses", count: data.stats.enrolled_courses, icon: "fa-book", color: "purple" },
          { label: "Teaching Courses", count: data.stats.teaching_courses, icon: "fa-users", color: "green" },
          { label: "Exchange Matches", count: data.stats.exchange_matches, icon: "fa-right-left", color: "orange" },
          { label: "Upcoming Sessions", count: data.stats.upcoming_sessions, icon: "fa-clock", color: "blue" },
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-xs font-medium mb-1">{item.label}</p>
              <h3 className="text-[#141033] text-2xl font-bold">{item.count}</h3>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getCardStyle(item.color)}`}>
              <i className={`fa-solid ${item.icon}`}></i>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Continue Learning */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#141033] font-bold text-lg">Continue Learning</h2>
          {data.continue_learning.length > 0 ? data.continue_learning.map((course: any) => (
            <div key={course.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#141033] flex items-center justify-center text-[#00FFFF] text-xl">
                <i className="fa-solid fa-pen-nib"></i>
              </div>
              <div className="flex-1">
                <h4 className="text-[#141033] font-bold text-sm">{course.title}</h4>
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                  <div className="bg-[#602AEA] h-1.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
            </div>
          )) : <p className="text-gray-400 text-sm italic">No active courses.</p>}
        </div>

        {/* My Teaching Courses */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#141033] font-bold text-lg">My Teaching Courses</h2>
          {data.my_teaching_courses.length > 0 ? data.my_teaching_courses.map((course: any) => (
            <div key={course.id} className="bg-white p-4 rounded-2xl shadow-sm border flex gap-4">
              <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center">
                <i className="fa-solid fa-chalkboard text-[#602AEA]"></i>
              </div>
              <div>
                <h4 className="text-[#141033] font-bold text-sm">{course.title}</h4>
                <p className="text-gray-400 text-xs">{course.category}</p>
              </div>
            </div>
          )) : <p className="text-gray-400 text-sm italic">No teaching courses yet.</p>}
        </div>

        {/* Upcoming Sessions List */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#141033] font-bold text-lg">Upcoming Sessions</h2>
          <div className="bg-white rounded-2xl shadow-sm border p-2">
            {data.upcoming_sessions_list.length > 0 ? data.upcoming_sessions_list.map((session: any) => (
              <div key={session.id} className="flex items-center gap-3 p-3 border-b">
                <div className="text-center w-10">
                  <p className="text-[#602AEA] text-[10px] font-bold">SESSION</p>
                </div>
                <div className="flex-1">
                  <h4 className="text-[#141033] font-bold text-sm">Session #{session.id}</h4>
                  <p className="text-gray-400 text-[10px]">{new Date(session.starts_at).toLocaleDateString()}</p>
                </div>
                <button className="bg-[#602AEA] text-white text-[10px] px-3 py-1 rounded-lg">Join</button>
              </div>
            )) : <p className="p-3 text-gray-400 text-sm italic">No upcoming sessions.</p>}
          </div>
        </div>

      </div>
    </div>
  );
}