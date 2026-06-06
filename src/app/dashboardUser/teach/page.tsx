"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Link from "next/link";

export default function TeachPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    api.get("/teach/overview")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading teaching data:", err));
  }, []);

  if (loading) return <div className="p-10 text-center">Loading Instructor Dashboard...</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-6 w-full max-w-[1600px] mx-auto">
      
      {/* 1. Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#141033] mb-2">Teach</h1>
        <p className="text-gray-500 text-sm mb-6">Manage your teaching experience and help others learn.</p>
        
        <div className="flex justify-between items-center border-b border-gray-200">
           {/* Navigation Tabs */}
           <div className="flex gap-6">
              <button className="text-[#602AEA] border-b-2 border-[#602AEA] pb-3 font-bold text-sm">Overview</button>
            
           </div>
           <Link href="/dashboardUser/create-course">
              <button className="bg-[#602AEA] text-white px-5 py-2.5 rounded-xl text-sm font-bold">+ Create New Course</button>
           </Link>
        </div>
      </div>

      {/* 2. Top Stats Cards (ديناميكية) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Courses" value={data.stats.total_courses} icon="fa-book" />
        <StatCard title="Total Students" value={data.stats.total_students} icon="fa-users" />
        <StatCard title="Average Rating" value={data.stats.average_rating} icon="fa-star" />
        <StatCard title="Total Earnings" value={`EGP ${data.stats.total_earnings}`} icon="fa-dollar-sign" />
      </div>

      {/* 3. Main Content Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Side: My Courses Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border">
          <h2 className="font-bold text-lg mb-6">My Teaching Courses</h2>
          <div className="flex flex-col gap-2">
            {data.my_courses.map((course: any) => (
              <div key={course.id} className="grid grid-cols-12 py-3 border-b items-center text-sm">
                <div className="col-span-6 font-bold">{course.title}</div>
                <div className="col-span-3 text-gray-500">{course.category}</div>
                <div className="col-span-3 font-bold text-right">EGP {course.price}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Recent Reviews */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border">
          <h2 className="font-bold text-lg mb-4">Recent Reviews</h2>
          <div className="space-y-4">
            {data.recent_reviews.map((review: any) => (
              <div key={review.id} className="text-xs border-b pb-2">
                <p className="font-bold">{review.rating} ⭐</p>
                <p className="text-gray-500">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-[#602AEA]">
        <i className={`fa-solid ${icon}`}></i>
      </div>
      <div>
        <p className="text-gray-500 text-xs">{title}</p>
        <h3 className="text-xl font-bold">{value}</h3>
      </div>
    </div>
  );
}