'use client';

import React from 'react';
import { Heart, Star, Check, Play, MessageSquare, ChevronDown } from 'lucide-react';

export default function CourseDetailsPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FE] p-8 text-[#141033]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-8">
        
        {/* Left Side: Main Info */}
        <div className="col-span-8 space-y-6">
          {/* Hero Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <div className="flex gap-6">
              <div className="w-[320px] h-48 bg-indigo-900 rounded-2xl flex items-center justify-center relative">
                <Play className="text-white fill-white cursor-pointer" size={40} />
                <div className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-white text-[10px] font-bold">▶ Preview Course</div>
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-2">UI/UX Design Fundamentals</h1>
                <p className="text-gray-500 text-sm mb-4">Learn the essential principles of UI/UX design and create user-centered digital experiences.</p>
                <div className="flex items-center gap-6 text-xs mb-4">
                  <div className="flex items-center gap-2">👤 <strong>Omar Tarek</strong> <span className="text-gray-400">Top Instructor</span></div>
                  <div className="flex items-center gap-1 text-yellow-500 font-bold">★ 4.8 <span className="text-gray-400 font-normal">(256 reviews)</span></div>
                  <div>👥 1,250 <span className="text-gray-400">Students Enrolled</span></div>
                </div>
                <div className="flex gap-2">
                  {['UI/UX', 'Design', 'Figma', 'User Research', 'Prototyping'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 rounded-lg text-[10px] font-bold">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* About Section & Tabs */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <div className="flex gap-8 border-b border-gray-100 mb-6 font-bold text-gray-400 text-sm">
              <button className="text-[#602AEA] border-b-2 border-[#602AEA] pb-3">About</button>
              <button className="pb-3 hover:text-[#602AEA]">Curriculum</button>
              <button className="pb-3 hover:text-[#602AEA]">Instructor</button>
              <button className="pb-3 hover:text-[#602AEA]">Reviews (256)</button>
              <button className="pb-3 hover:text-[#602AEA]">Q&A</button>
            </div>

            <h2 className="text-lg font-bold mb-3">About This Course</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">This course is designed for beginners who want to start their journey in UI/UX design. You'll learn the fundamental concepts, tools, and methodologies used by professional designers.</p>

            <div className="bg-[#F8F7FF] p-6 rounded-2xl mb-6">
              <h3 className="font-bold text-sm mb-3">What you'll get</h3>
              <ul className="grid grid-cols-2 gap-y-2 text-xs text-gray-700">
                <li className="flex items-center gap-2"><Check size={14} className="text-[#602AEA]"/> Full lifetime access</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#602AEA]"/> Access on mobile and desktop</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#602AEA]"/> Practice files and resources</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#602AEA]"/> Certificate of completion</li>
              </ul>
            </div>

            <h3 className="font-bold text-sm mb-3">Skills You'll Gain</h3>
            <div className="flex gap-2 mb-8">
              {['User Interface Design', 'User Experience Design', 'Wireframing', 'Prototyping', 'Figma', 'User Research'].map(s => (
                <span key={s} className="px-3 py-1.5 bg-gray-50 rounded-lg text-[10px] font-bold border border-gray-100">{s}</span>
              ))}
            </div>

            {/* Students Reviews Section */}
            <h3 className="font-bold text-lg mb-4">Students Reviews</h3>
            <div className="flex gap-8 items-start">
              <div className="text-center">
                <div className="text-5xl font-bold mb-1">4.8</div>
                <div className="flex text-yellow-400 text-xs mb-2">★★★★★</div>
                <div className="text-gray-400 text-[10px]">(256 reviews)</div>
              </div>
              <div className="flex-1 space-y-2">
                {[78, 15, 5, 1, 1].map((p, i) => (
                  <div key={i} className="flex items-center gap-3 text-[10px]">
                    <span className="w-4">{5-i} ★</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full"><div style={{width: `${p}%`}} className="h-full bg-yellow-400 rounded-full"/></div>
                    <span className="w-8 text-right">{p}%</span>
                  </div>
                ))}
              </div>
              <div className="w-1/3 bg-gray-50 p-4 rounded-xl border">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full" />
                  <p className="font-bold text-xs">Sara Ahmed <span className="text-[10px] text-green-600 block">Verified Purchase</span></p>
                </div>
                <p className="text-[10px] text-gray-500">Amazing course! Everything is explained in a simple way and the projects helped me a lot.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Sidebar */}
        <div className="col-span-4 space-y-6">
          {/* Price Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-3xl font-bold mb-1">EGP 1,500 <span className="text-sm line-through text-gray-400 font-normal">EGP 2,000</span></h2>
            <span className="text-[#602AEA] font-bold text-[10px] bg-[#F8F7FF] px-2 py-1 rounded">25% OFF</span>
            <button className="w-full bg-[#602AEA] text-white py-4 rounded-xl font-bold mt-6 mb-3 hover:bg-[#5022C0] transition">Enroll Now</button>
            <button className="w-full border border-gray-200 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50">
              <Heart size={18} /> Add to Wishlist
            </button>
          </div>

          {/* Instructor Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-sm mb-4">Instructor</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full" />
              <div>
                <p className="font-bold text-sm">Omar Tarek ✓</p>
                <p className="text-[10px] text-gray-500">UI/UX Designer & Instructor • 4.9 ★ (1,245 reviews)</p>
              </div>
            </div>
            <button className="w-full border border-gray-200 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-50">View Instructor Profile</button>
          </div>

          {/* Support Box */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-sm mb-2">Have questions?</h3>
            <p className="text-[10px] text-gray-500 mb-4">We're here to help!</p>
            <button className="w-full border border-gray-200 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
              <MessageSquare size={16} /> Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}