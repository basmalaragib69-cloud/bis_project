"use client";
import { useState, useEffect } from "react";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    // سنضيف الحقول الأخرى هنا
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. جلب بيانات المستخدم الحالية
    api.get("/settings")
      .then((res) => {
        setFormData(res.data.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading settings:", err));
  }, []);

  // 2. دالة حفظ البيانات
  const handleUpdate = async () => {
    try {
      await api.put("/settings", formData);
      alert("Settings updated successfully!");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update settings. Please check your inputs.");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading Settings...</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-6 w-full max-w-[1600px] mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-[#141033] mb-2">Settings</h1>
        <p className="text-gray-500 text-sm">Manage your account preferences and platform settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start mt-2">
        {/* Column 1: Account Information */}
        <div className="flex flex-col gap-6 min-w-0">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-[#141033] mb-5 flex items-center gap-2">
              <i className="fa-regular fa-user text-[#602AEA]"></i> Account Information
            </h3>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col xl:flex-row xl:items-center gap-2 xl:gap-4">
                <label className="text-xs font-semibold text-gray-600 w-28">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="flex-1 h-10 rounded-xl border border-gray-200 px-3 text-sm text-[#141033] outline-none focus:border-[#602AEA] transition" 
                />
              </div>

              <div className="flex flex-col xl:flex-row xl:items-center gap-2 xl:gap-4">
                <label className="text-xs font-semibold text-gray-600 w-28">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="flex-1 h-10 rounded-xl border border-gray-200 px-3 text-sm text-[#141033] outline-none focus:border-[#602AEA] transition" 
                />
              </div>

              <div className="flex flex-col xl:flex-row xl:items-center gap-2 xl:gap-4">
                <label className="text-xs font-semibold text-gray-600 w-28">Phone Number</label>
                <input 
                  type="tel" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="flex-1 h-10 rounded-xl border border-gray-200 px-3 text-sm text-[#141033] outline-none focus:border-[#602AEA] transition" 
                />
              </div>

              <div className="flex justify-start xl:justify-center mt-2">
                <button onClick={handleUpdate} className="bg-[#602AEA] text-white px-8 py-2.5 rounded-xl text-xs font-bold hover:bg-[#4E1FC3] w-full xl:w-auto transition">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
          {/* باقي الأجزاء (Language, Privacy) توضع هنا بنفس الطريقة */}
        </div>
        
        {/* باقي الكود يظل كما هو مع استبدال الـ Inputs بـ value و onChange */}
      </div>
    </div>
  );
}