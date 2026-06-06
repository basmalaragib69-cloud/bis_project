"use client";

import React, { useState } from 'react';
import { createSection } from "@/services/courseService";
import { Plus } from 'lucide-react';

export default function CurriculumDesign({ courseId }: { courseId: number }) {

  const [sections, setSections] = useState<any[]>([]);

  const handleAddSection = async () => {
    const title = prompt("Enter section title:");
    if (!title) return;
    
    try {
    
      const res = await createSection(courseId, title) as any;
      
      
      if (res && res.section) {
        setSections((prev) => [...(prev || []), res.section]);
      }
    } catch (err) {
      console.error("Error adding section:", err);
      alert("Failed to add section.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FE] p-8">
      <button 
        onClick={handleAddSection}
        className="flex items-center gap-2 px-4 py-2 border-2 border-gray-900 rounded-xl font-bold text-sm hover:bg-gray-50"
      >
        <Plus size={18} /> Add Section
      </button>

      
      <div className="mt-6">
        {sections.map((section) => (
          <div key={section.id} className="bg-white rounded-2xl border p-6 mb-4 shadow-sm">
             <h3 className="font-bold text-[#141033]">{section.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}