"use client";
import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, Heart, Star, SlidersHorizontal, Plus } from 'lucide-react';
import Link from "next/link";
import { api } from "@/lib/api";

export default function ExploreCourses() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ search: "", category: "" });

  // 1. جلب الكورسات مع الفلاتر
  useEffect(() => {
    const params = new URLSearchParams(filters).toString();
    api.get(`/explore/courses?${params}`).then((res) => setCourses(res.data.courses));
  }, [filters]);

  // 2. جلب التصنيفات
  useEffect(() => {
    api.get("/explore/categories").then((res) => setCategories(res.data.categories));
  }, []);

  return (
    <div className="flex-1 bg-[#F8F9FE] flex flex-col p-8 gap-8">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Explore Courses</h1>
          <p className="text-gray-500 text-sm">Discover and enroll in courses to learn new skills.</p>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Left Side: Courses List */}
        <div className="flex-1">
          {/* Search */}
          <div className="mb-6 bg-white rounded-full px-4 py-3 border border-gray-200 shadow-sm flex items-center">
            <Search className="w-5 h-5 text-gray-400 mr-2" />
            <input 
              onChange={(e) => setFilters({...filters, search: e.target.value})}
              placeholder="Search courses..." 
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course: any) => (
              <Link href={`/dashboardUser/course/${course.id}`} key={course.id}>
                <div className="bg-white rounded-2xl p-4 border shadow-sm hover:shadow-md transition">
                  <div className="w-full h-40 rounded-xl mb-4 bg-indigo-900 flex items-center justify-center text-white font-bold">
                    {course.title.charAt(0)}
                  </div>
                  <h3 className="font-bold text-[15px] mb-1 truncate">{course.title}</h3>
                  <p className="text-xs text-gray-500 mb-3">{course.teacher_name}</p>
                  <div className="flex justify-between items-center border-t pt-3">
                    <span className="font-bold text-gray-900">EGP {course.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Side: Filters & Categories */}
        <div className="w-72 space-y-6">
          {/* Categories List (Dynamic) */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4">Categories</h2>
            <ul className="space-y-3">
              {categories.map((cat: any, idx) => (
                <li key={idx} 
                    className="flex justify-between items-center text-sm cursor-pointer hover:text-indigo-600"
                    onClick={() => setFilters({...filters, category: cat.category})}>
                  <span className="text-gray-700">{cat.category}</span>
                  <span className="text-xs text-gray-400">{cat.total}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}