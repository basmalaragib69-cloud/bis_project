'use client';

import React from 'react';
import { 
  Play, Star, BookOpen, Clock, UploadCloud, Plus, GripVertical, X, 
  ChevronDown, AlignLeft, Bold, Italic, Underline, List, Link as LinkIcon, Award, Check, MessageSquareText 
} from 'lucide-react';
 import Link from "next/link"
export default function CreateCoursePage() {
  return (
    <div className="min-h-screen bg-[#F8F9FE] p-8 text-[#141033]">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Create a New Course</h1>
        <p className="text-gray-500 text-sm">Build a high-quality course and share your knowledge with learners around the world.</p>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center gap-2 mb-10">
        {[
          { id: 1, title: 'Basic Information', status: 'active' },
          { id: 2, title: 'Curriculum', status: 'pending' },
          { id: 3, title: 'Pricing', status: 'pending' },
          { id: 4, title: 'Preview & Publish', status: 'pending' },
        ].map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center gap-2 ${step.status === 'active' ? 'text-[#330E78]' : 'text-gray-400'}`}>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step.status === 'active' ? 'bg-[#330E78] text-white' : 'bg-gray-200'}`}>
                {step.id}
              </span>
              <span className="text-sm font-bold">{step.title}</span>
            </div>
            {idx < 3 && <div className="w-16 h-[1px] bg-gray-300 mx-4" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Form */}
        <div className="col-span-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Course Title *</label>
                <input type="text" placeholder="Enter an engaging title for your course" className="w-full p-3 rounded-xl border border-gray-200 text-sm" />
                <p className="text-[10px] text-right text-gray-400 mt-1">0/100</p>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Short Description *</label>
                <textarea placeholder="Write a short description that explains what students will learn" className="w-full p-3 rounded-xl border border-gray-200 h-24 text-sm" />
                <p className="text-[10px] text-right text-gray-400 mt-1">0/160</p>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Full Description *</label>
                <div className="border rounded-t-xl p-2 flex gap-3 text-gray-500 bg-gray-50">
                  <Bold size={16}/><Italic size={16}/><Underline size={16}/><List size={16}/><List size={16}/><AlignLeft size={16}/><LinkIcon size={16}/>
                </div>
                <textarea placeholder="Write a detailed description..." className="w-full p-3 rounded-b-xl border-x border-b border-gray-200 h-40 text-sm" />
                <p className="text-[10px] text-right text-gray-400 mt-1">0/2000</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Category *</label>
                  <div className="relative"><select className="w-full p-3 rounded-xl border border-gray-200 appearance-none text-sm text-gray-400"><option>Select a category</option></select><ChevronDown className="absolute right-3 top-3.5 text-gray-400" size={16}/></div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Level *</label>
                  <div className="relative"><select className="w-full p-3 rounded-xl border border-gray-200 appearance-none text-sm text-gray-400"><option>Select level</option></select><ChevronDown className="absolute right-3 top-3.5 text-gray-400" size={16}/></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Language *</label>
                  <div className="relative"><select className="w-full p-3 rounded-xl border border-gray-200 appearance-none text-sm text-gray-400"><option>Select language</option></select><ChevronDown className="absolute right-3 top-3.5 text-gray-400" size={16}/></div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Tags</label>
                  <input type="text" placeholder="Add tags (e.g. UI/UX, Design, Figma)" className="w-full p-3 rounded-xl border border-gray-200 text-sm" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Course Thumbnail *</label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl h-48 flex flex-col items-center justify-center text-gray-400">
                  <UploadCloud size={32} />
                  <p className="font-bold text-sm mt-2">Click to upload image</p>
                  <p className="text-xs">PNG, JPG up to 5MB (16:9 recommended)</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">What will students learn? *</label>
                {['e.g. Design user-centered interfaces', 'e.g. Create wireframes and prototypes', 'e.g. Conduct user research effectively'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 mb-2">
                    <GripVertical className="text-gray-300" />
                    <input type="text" defaultValue={item} className="flex-1 p-2 rounded-lg border border-gray-200 text-sm" />
                    <X size={16} className="cursor-pointer text-gray-400" />
                  </div>
                ))}
                <button className="text-[#330E78] font-bold text-sm flex items-center gap-1 mt-2"><Plus size={16}/> Add Outcome</button>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Requirements</label>
                <input type="text" placeholder="e.g. Basic computer skills" className="w-full p-3 rounded-xl border border-gray-200 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Target Audience</label>
                <input type="text" placeholder="e.g. Beginners, Designers, Students" className="w-full p-3 rounded-xl border border-gray-200 text-sm" />
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-between border-t pt-6">
            <button className="px-8 py-3 rounded-xl border font-bold text-gray-600">Save as Draft</button>
             <Link href="/dashboardUser/create-course/curriculum">
            <button className="px-8 py-3 rounded-xl bg-[#330E78] text-white font-bold">Next: Add Curriculum →</button>
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-sm mb-4">Tips for a Great Course</h3>
             <ul className="text-xs text-gray-600 space-y-3">
               {[
                 'Choose a clear and specific title.',
                 'Write a detailed description.',
                 'Use high-quality thumbnail.',
                 'Define outcomes your students will achieve.',
                 'Organize your curriculum in a logical way.'
               ].map((tip, i) => (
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

          {/* الجزء الجديد الذي طلبته */}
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