"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api"; // تأكدي أن هذا المسار صحيح
import { BookOpen, Calendar, DollarSign, GraduationCap, Users } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserPlus, faBook, faDollarSign, faStar, faFlag } from "@fortawesome/free-solid-svg-icons";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
   
    api.get("/dashboard")
      .then((res) => {
        setData(res.data); 
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard data.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center">Loading dashboard...</div>;
  if (error) return <div className="p-10 text-red-500 text-center">{error}</div>;
  if (!data) return null;

  return (
    <div className="w-full p-6 bg-[#f5f5f7]">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-8">
        <div>
          <h1 className="text-[30px] font-bold text-[#2D2D2D]">Dashboard Overview</h1>
          <p className="text-gray-500 text-[17px] mt-1">Welcome back, Admin!</p>
        </div>
      </div>

      {/* STAT CARDS - البيانات الديناميكية */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Students" value={data.total_students} icon={Users} color="bg-[#EEE4FF]" iconColor="text-[#7B3AED]" trend="Active members" />
        <StatCard title="Total Teachers" value={data.total_teachers} icon={GraduationCap} color="bg-[#EEE4FF]" iconColor="text-[#7B3AED]" trend="Instructors" />
        <StatCard title="Total Courses" value={data.total_courses} icon={BookOpen} color="bg-[#EAF3FF]" iconColor="text-[#2F80ED]" trend="Programs" />
        <StatCard title="Revenue" value={`EGP ${data.total_revenue}`} icon={DollarSign} color="bg-[#FFF4D8]" iconColor="text-[#D4A514]" trend="Total earnings" />
      </div>

      {/* ACTIVITIES */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-8">
        <div className="bg-white rounded-xl border p-6">
          <h2 className="text-[26px] font-semibold text-[#4B119D] mb-6">Recent Activities</h2>
          <div className="space-y-6">
            {data.recent_activities?.map((item: any, index: number) => (
              <ActivityItem key={index} icon={getIconForType(item.type)} text={item.message} time={new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} bg={getActivityBg(item.type)} color={getActivityColor(item.type)} />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-6 flex items-center justify-center">
            <p className="text-gray-400 italic">Revenue Chart Area</p>
        </div>
      </div>

      {/* TABLES */}
      <div className="bg-white rounded-xl border p-6 mb-8">
        <h2 className="text-[26px] font-semibold text-[#4B119D] mb-6">Latest Users</h2>
        <table className="w-full">
          <thead><tr className="text-gray-500 border-b text-sm"><th className="pb-4">Name</th><th className="pb-4">Joined</th></tr></thead>
          <tbody>
            {data.latest_users?.map((user: any) => (
              <tr key={user.id} className="border-b text-sm"><td className="py-4">{user.name}</td><td className="py-4">{new Date(user.created_at).toLocaleDateString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- Helper Components ---
function StatCard({ title, value, icon: Icon, color, iconColor, trend }: any) {
  return (
    <div className="bg-white rounded-xl border p-5 flex items-center gap-4">
      <div className={`w-[60px] h-[60px] rounded-full ${color} flex items-center justify-center`}><Icon size={24} className={iconColor} /></div>
      <div><h3 className="text-sm font-semibold">{title}</h3><p className="text-2xl font-bold">{value}</p></div>
    </div>
  );
}

function ActivityItem({ icon, text, time, bg, color }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className={`w-[40px] h-[40px] rounded-full ${bg} flex items-center justify-center`}><FontAwesomeIcon icon={icon} className={`${color}`} /></div>
      <div className="flex-1 flex justify-between"><p className="text-sm">{text}</p><span className="text-gray-400 text-xs">{time}</span></div>
    </div>
  );
}

function getIconForType(type: string) {
  switch (type) {
    case 'user': return faUserPlus;
    case 'course': return faBook;
    case 'payment': return faDollarSign;
    case 'report': return faFlag;
    default: return faStar;
  }
}

function getActivityBg(type: string) {
  const map: any = { user: 'bg-[#EEE4FF]', course: 'bg-[#EAF3FF]', payment: 'bg-[#FFF4D8]', report: 'bg-[#FFE4E4]' };
  return map[type] || 'bg-gray-100';
}

function getActivityColor(type: string) {
  const map: any = { user: 'text-[#7B3AED]', course: 'text-[#2F80ED]', payment: 'text-[#D4A514]', report: 'text-[#FF5A5A]' };
  return map[type] || 'text-gray-500';
}