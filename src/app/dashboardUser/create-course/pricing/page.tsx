'use client';

import React from 'react';
import { 
  ChevronRight, ShieldCheck, Play, Info, Lock, 
  Calendar, FileText, RefreshCw, ChevronDown, HelpCircle,
  Star, BookOpen, Clock, Award, Users, CheckCircle2, Check, MessageSquareText,
 
} from 'lucide-react';
import Link from 'next/link';
export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FE] p-8 text-[#141033]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Create a New Course</h1>
        <p className="text-gray-500 text-sm">Build a high-quality course and share your knowledge with learners around the world.</p>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center gap-4 mb-8">
        {[
          { id: 1, title: 'Basic Information', status: 'done' },
          { id: 2, title: 'Curriculum', status: 'done' },
          { id: 3, title: 'Pricing', status: 'active' },
          { id: 4, title: 'Preview & Publish', status: 'pending' },
        ].map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center gap-2 ${step.status === 'active' ? 'text-indigo-700' : 'text-gray-400'}`}>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step.status === 'done' ? 'bg-[#602AEA] text-white' : step.status === 'active' ? 'bg-[#602AEA] text-white' : 'bg-gray-200'}`}>
                {step.status === 'done' ? <CheckCircle2 size={18} /> : step.id}
              </span>
              <span className="text-sm font-bold">{step.title}</span>
            </div>
            {idx < 3 && <div className="w-16 h-[2px] bg-gray-200 mx-4" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Form */}
        <div className="col-span-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold mb-1">Set Your Pricing</h2>
          <p className="text-sm text-gray-500 mb-6">Choose a price for your course and additional options.</p>

          <h3 className="text-sm font-bold mb-4">Course Type</h3>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-2xl border-2 border-[#602AEA] bg-[#F8F7FF] cursor-pointer">
              <div className="font-bold flex items-center gap-2 mb-1">● Paid Course</div>
              <p className="text-xs text-gray-500 flex items-center gap-1"><Lock size={12}/> Set a one-time price for full access.</p>
            </div>
            <div className="p-4 rounded-2xl border-2 border-gray-200 cursor-pointer hover:border-gray-300">
              <div className="font-bold flex items-center gap-2 mb-1">○ Free Course</div>
              <p className="text-xs text-gray-500 flex items-center gap-1">🎁 Offer free access to your course.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-6">
            <div>
              <label className="block text-sm font-bold mb-2">Price (EGP) *</label>
              <div className="relative">
                <input type="text" defaultValue="1,500" className="w-full p-3 rounded-xl border border-gray-200" />
                <span className="absolute right-4 top-3 text-sm font-bold text-gray-400">EGP</span>
              </div>
            </div>
            <div className="bg-[#F8F7FF] p-4 rounded-2xl border border-[#E0D7FF]">
              <div className="flex items-center gap-2 font-bold mb-3 text-[#602AEA] text-sm"><ShieldCheck size={18} /> Students will pay: <span className="text-lg">EGP 1,125</span></div>
              <div className="text-[11px] text-gray-600 space-y-1">
                <div className="flex justify-between"><span>Original Price</span> <span>EGP 1,500</span></div>
                <div className="flex justify-between"><span>Discount</span> <span>25%</span></div>
                <div className="flex justify-between font-bold text-gray-900"><span>You Earn</span> <span>EGP 1,013</span></div>
                <div className="pt-2 text-[10px] text-gray-400 flex items-center gap-1"><Info size={10}/> Platform fee: 10% will be deducted from your earnings.</div>
              </div>
            </div>
          </div>

          <label className="block text-sm font-bold mb-2">Discount (Optional)</label>
          <div className="flex gap-4 mb-8">
            <input type="number" defaultValue="25" className="w-1/3 p-3 rounded-xl border border-gray-200" />
            <div className="flex-1 relative">
                <select className="w-full p-3 rounded-xl border border-gray-200 appearance-none bg-white"><option>% Percentage</option></select>
                <ChevronDown className="absolute right-4 top-3.5 text-gray-400" size={16}/>
            </div>
          </div>

          <h3 className="text-sm font-bold mb-4">Additional Pricing Options</h3>
          {[
            { label: 'Enable Drip Content', icon: <Calendar size={16}/> },
            { label: 'Include Certificate', icon: <FileText size={16}/> },
            { label: 'Refund Policy', icon: <RefreshCw size={16}/> }
          ].map((opt, i) => (
            <div key={opt.label} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl mb-3">
              <div className="flex items-center gap-3 font-bold text-sm">
                <div className="text-gray-400">{opt.icon}</div> {opt.label}
              </div>
              <div className={`w-10 h-5 rounded-full relative ${i === 1 ? 'bg-[#602AEA]' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full ${i === 1 ? 'right-1' : 'left-1'}`}></div>
              </div>
            </div>
          ))}

          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl mt-6 text-gray-500 text-xs border border-gray-100">
            <Lock size={16} /> 
            <span><strong>Payment & Security</strong><br/>All payments are processed securely. You will receive your earnings directly to your account balance.</span>
          </div>

          <div className="mt-8 flex justify-between pt-8 border-t">
            <Link href="/dashboardUser/create-course/curriculum">
            <button className="px-8 py-3 rounded-xl border font-bold text-gray-600">← Back</button>
            </Link>
            <Link href="/dashboardUser/create-course/preview-publish">
          <button className="px-8 py-3 rounded-xl bg-[#602AEA] text-white font-bold flex items-center gap-2">Next: Preview & Publish <ChevronRight size={18} /></button>
          </Link>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 w-80">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-sm mb-4">Tips for a Great Course</h3>
            <ul className="text-xs text-gray-600 space-y-3">
              {['Choose a clear and specific title.', 'Write a detailed description.', 'Use high-quality thumbnail.', 'Define outcomes your students will achieve.', 'Organize your curriculum in a logical way.'].map((tip, i) => (
                <li key={i} className="flex gap-2"><Check size={14} className="text-[#330E78]"/> {tip}</li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-sm mb-4">Course Preview</h3>
            <div className="w-full h-32 bg-indigo-900 rounded-xl mb-3 flex items-center justify-center text-white"><Play size={32} /></div>
            <p className="font-bold text-sm">UI/UX Design Fundamentals</p>
            <div className="flex items-center gap-2 text-xs text-gray-500 mt-2"><div className="w-6 h-6 rounded-full bg-gray-200"></div> Shahd Ahmed • Beginner</div>
            <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold mt-2"><Star size={14} className="fill-current"/> 4.8 (256 reviews)</div>
            <div className="mt-3 space-y-1 text-xs text-gray-600">
               <div><BookOpen size={14} className="inline"/> 12 Lessons</div>
               <div><Clock size={14} className="inline"/> 5h 30m Total Length</div>
               <div><Award size={14} className="inline"/> Certificate of Completion</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-sm mb-4">Upload Guidelines</h3>
             <ul className="text-xs text-gray-600 space-y-2">
               {['Video: MP4, MOV up to 2GB','Audio: MP3, WAV up to 500MB','Document: PDF up to 50MB','Image: JPG, PNG up to 5MB'].map((g,i) => (
                 <li key={i} className="flex gap-2"><Check size={14} className="text-[#330E78]"/> {g}</li>
               ))}
             </ul>
          </div>

          {/* Need Help Section */}
          <div className="bg-[#F8F7FF] p-6 rounded-3xl border border-[#EBE8FF] shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-[#330E78]"><MessageSquareText size={24}/></div>
              <h3 className="font-bold text-sm">Need Help?</h3>
            </div>
            <p className="text-xs text-gray-600 mb-4">Check our Instructor Guide or contact support if you need help.</p>
            <button className="w-full bg-white border border-[#330E78] text-[#330E78] py-3 rounded-xl text-xs font-bold hover:bg-[#330E78] hover:text-white transition">Visit Help Center</button>
          </div>
        </div>
      </div>
    </div>
  );
}