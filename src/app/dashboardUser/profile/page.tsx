"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const [pRes, sRes, aRes, rRes] = await Promise.all([
          api.get("/profile"),
          api.get("/profile/stats"),
          api.get("/profile/achievements"),
          api.get("/profile/reviews"),
        ]);
        setProfile(pRes.data.data);
        setStats(sRes.data.data);
        setAchievements(aRes.data.data);
        setReviews(rRes.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Error loading profile:", err);
        setLoading(false);
      }
    };
    fetchProfileData();
  }, []);

  if (loading) return <div className="p-20 text-center">Loading Profile...</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-6 w-full max-w-[1600px] mx-auto">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#141033] mb-2">Profile</h1>
          <p className="text-gray-500 text-sm">Manage your profile, track your progress and showcase your journey.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Left Side */}
        <div className="xl:col-span-2 flex flex-col gap-6 min-w-0">
          {/* Main Profile Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col xl:flex-row gap-8">
            <div className="w-32 h-32 rounded-full bg-[#602AEA] text-white flex items-center justify-center font-bold text-4xl shrink-0">
              {profile?.name?.split(' ').map((n:any)=>n[0]).join('')}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-[#141033]">{profile?.name}</h2>
              <p className="text-gray-600 text-sm">{profile?.role || "Member"}</p>
              <p className="text-sm text-gray-500 mt-4">{profile?.bio || "No bio available."}</p>
            </div>
            {/* Stats Badges */}
            <div className="flex gap-4">
               <div className="bg-[#F8F9FA] p-4 rounded-2xl w-28 text-center">
                 <h3 className="text-xl font-bold">{stats?.courses_enrolled}</h3>
                 <p className="text-[10px] text-gray-500">Enrolled</p>
               </div>
               <div className="bg-[#F8F9FA] p-4 rounded-2xl w-28 text-center">
                 <h3 className="text-xl font-bold">{stats?.courses_teaching}</h3>
                 <p className="text-[10px] text-gray-500">Teaching</p>
               </div>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border grid grid-cols-2 lg:grid-cols-5 gap-4">
             <StatItem label="Average Rating" value={stats?.average_rating} icon="fa-star" color="text-yellow-500" />
             <StatItem label="Exchanges" value={stats?.exchanges_done} icon="fa-right-left" color="text-purple-500" />
             {/* أضيفي باقي الـ stats بنفس الطريقة */}
          </div>
        </div>

        {/* Right Side */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          {/* Achievements */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <h3 className="font-bold mb-4">Achievements</h3>
            <div className="flex flex-col gap-4">
              {achievements.map((ach: any, i: number) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center"><i className="fa-solid fa-trophy"></i></div>
                  <div>
                    <p className="text-xs font-bold">{ach.title}</p>
                    <p className="text-[10px] text-gray-500">{ach.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function StatItem({ label, value, icon, color }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-full bg-gray-50 ${color} flex items-center justify-center`}><i className={`fa-solid ${icon}`}></i></div>
      <div><h4 className="font-bold text-sm">{value}</h4><p className="text-[10px] text-gray-400">{label}</p></div>
    </div>
  );
}