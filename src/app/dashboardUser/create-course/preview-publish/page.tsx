'use client';

import React, { useState } from 'react';
import { 
  Play, Star, BookOpen, Clock, UploadCloud, Plus, GripVertical, X, 
  ChevronDown, AlignLeft, Bold, Italic, Underline, List, Link as LinkIcon, 
  Award, Check, MessageSquareText, CheckCircle2, Edit, Send, 
  Calendar, ShieldCheck, Tag, FileText, Users, Lock, CreditCard
} from 'lucide-react';
import Link from 'next/link';

// ---EnrollModal Component (نافذة الدفع) ---
function EnrollModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null; // لا تظهر شيئاً إذا كانت النافذة مغلقة

  const [paymentMethod, setPaymentMethod] = useState<'visa' | 'mastercard'>('visa');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 transition-opacity duration-300">
      {/* Container with rounded corners from image */}
      <div className="bg-white rounded-3xl w-full max-w-5xl p-10 relative shadow-2xl flex gap-10">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-black transition">
          <X size={28}/>
        </button>
        
        {/* Left Side: Order Summary */}
        <div className="w-1/2 border-r pr-10 border-gray-100">
          <div className="flex items-center gap-3 mb-8 text-[#330E78] font-bold text-xl">
            <Lock size={24} /> <h2>Complete Your Enrollment</h2>
          </div>
          
          <p className="text-sm text-gray-500 mb-8">
            You're enrolling in <span className="font-bold text-[#141033]">UI/UX Design Fundamentals</span>. Review your order.
          </p>
          
          <div className="space-y-5">
            <div className="flex justify-between text-sm">
              <span>UI/UX Design Fundamentals ( शाहद अहमद )</span> 
              <span className="font-bold">EGP 1,500</span>
            </div>
            <div className="flex justify-between text-sm text-green-600 font-bold">
              <span>Discount (25% OFF)</span> 
              <span>-EGP 500</span>
            </div>
            <div className="border-t border-gray-100 pt-5 flex justify-between font-bold text-lg text-[#141033]">
              <span>Total Amount</span> 
              <span className="text-2xl">EGP 1,500</span>
            </div>
          </div>
          
          {/* Security & Access Badges */}
          <div className="grid grid-cols-2 gap-4 mt-12 text-center text-xs text-gray-600">
             <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl">
               <Check size={16} className="text-[#330E78]"/> Lifetime Access
             </div>
             <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl">
               <Check size={16} className="text-[#330E78]"/> Mobile & Desktop Access
             </div>
             <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl col-span-2">
               <ShieldCheck size={16} className="text-[#330E78]"/> Secure Checkout by PayMob
             </div>
          </div>
        </div>

        {/* Right Side: Payment Details */}
        <div className="w-1/2">
          <h3 className="font-bold text-lg mb-6 text-[#141033]">Payment Details</h3>
          
          {/* Payment Method Selector */}
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setPaymentMethod('visa')}
              className={`flex-1 flex items-center gap-2 border p-4 rounded-xl transition ${paymentMethod === 'visa' ? 'border-[#330E78] bg-[#F8F7FF]' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <CreditCard size={18} className={paymentMethod === 'visa' ? 'text-[#330E78]' : 'text-gray-400'}/>
              <span className={`font-bold text-sm ${paymentMethod === 'visa' ? 'text-[#330E78]' : 'text-gray-600'}`}>Visa</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('mastercard')}
              className={`flex-1 flex items-center gap-2 border p-4 rounded-xl transition ${paymentMethod === 'mastercard' ? 'border-[#330E78] bg-[#F8F7FF]' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <CreditCard size={18} className={paymentMethod === 'mastercard' ? 'text-[#330E78]' : 'text-gray-400'}/>
              <span className={`font-bold text-sm ${paymentMethod === 'mastercard' ? 'text-[#330E78]' : 'text-gray-600'}`}>Mastercard</span>
            </button>
          </div>

          {/* Form */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-700">Card Number *</label>
              <input type="text" placeholder="xxxx xxxx xxxx xxxx" className="w-full p-3.5 border border-gray-100 rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-700">Cardholder Name *</label>
              <input type="text" placeholder="John Doe" className="w-full p-3.5 border border-gray-100 rounded-xl text-sm" />
            </div>
            <div className="flex gap-5">
              <div className="w-1/2">
                <label className="block text-sm font-bold mb-2 text-gray-700">Expiry Date *</label>
                <input type="text" placeholder="MM / YY" className="w-full p-3.5 border border-gray-100 rounded-xl text-sm" />
              </div>
              <div className="w-1/2">
                <label className="block text-sm font-bold mb-2 text-gray-700">CVV *</label>
                <input type="text" placeholder="123" className="w-full p-3.5 border border-gray-100 rounded-xl text-sm" />
              </div>
            </div>
            
            <button className="w-full bg-[#330E78] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 text-lg hover:bg-[#250a58] transition">
              <Lock size={18}/> Pay Now (EGP 1,500)
            </button>
            <p className="text-[11px] text-center text-gray-400 mt-3 flex items-center justify-center gap-1">
              <ShieldCheck size={12}/> All transactions are secure and encrypted.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function PreviewPublishPage() {
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false); 
  return (
    <div className="min-h-screen bg-[#F8F9FE] p-8 text-[#141033]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Create a New Course</h1>
        <p className="text-gray-500 text-sm">Review the information of your course before publishing.</p>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center gap-4 mb-10">
        {[
          { id: 1, title: 'Basic Information', status: 'done' },
          { id: 2, title: 'Curriculum', status: 'done' },
          { id: 3, title: 'Pricing', status: 'done' },
          { id: 4, title: 'Preview & Publish', status: 'active' },
        ].map((step, idx) => (
          <div key={step.id} className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm bg-[#330E78] text-white`}>
              {idx < 3 ? <Check size={18}/> : '4'}
            </span>
            <span className="text-sm font-bold">{step.title}</span>
            {idx < 3 && <div className="w-16 h-[1px] bg-gray-300 ml-4" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Section */}
        <div className="col-span-8 space-y-8">
          
          {/* Course Summary Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg">Course Summary</h2>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-xl font-bold text-sm hover:bg-gray-50"><Edit size={16}/> Edit</button>
            </div>
            <div className="flex gap-6">
              <div className="w-40 h-28 bg-indigo-900 rounded-2xl flex items-center justify-center text-white"><Play size={24}/></div>
              <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-sm flex-1">
                <div className="flex items-center gap-2"><Calendar size={16} className="text-gray-400"/> <div><p className="text-gray-500">Course Title</p><p className="font-bold">UI/UX Design Fundamentals</p></div></div>
                <div className="flex items-center gap-2"><Tag size={16} className="text-gray-400"/> <div><p className="text-gray-500">Price</p><p className="font-bold">EGP 1,500</p></div></div>
                <div className="flex items-center gap-2"><FileText size={16} className="text-gray-400"/> <div><p className="text-gray-500">Category</p><p className="font-bold">Design</p></div></div>
                <div className="flex items-center gap-2"><Clock size={16} className="text-gray-400"/> <div><p className="text-gray-500">Duration</p><p className="font-bold">5h 30m</p></div></div>
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-gray-400"/> <div><p className="text-gray-500">Certificate</p><p className="font-bold text-green-600">Included</p></div></div>
              </div>
            </div>
          </div>

          {/* Student View Preview */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="font-bold text-lg mb-4">Course Preview <span className="text-sm text-gray-400 font-normal">(As students will see it)</span></h2>
            <div className="border rounded-2xl p-4 flex gap-6">
              <div className="w-1/3 bg-gray-100 rounded-xl h-40"></div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">UI/UX Design Fundamentals</h3>
                <div className="flex items-center gap-2 my-2"><div className="w-6 h-6 rounded-full bg-gray-200"></div> <span className="font-bold text-sm">Shahd Ahmed</span> <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded text-xs">Beginner</span></div>
                <div className="text-yellow-500 font-bold text-sm mb-2">4.8 <span className="text-gray-400">(256 reviews)</span></div>
                <p className="text-sm text-gray-600">Learn the essential principles of UI/UX design and create user-centered digital experiences...</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">EGP 1,500 <span className="text-sm text-gray-400 line-through">EGP 2,000</span></p>
                <div className="text-xs bg-purple-100 text-purple-700 font-bold py-1 px-2 rounded mt-1 inline-block">25% OFF</div>
                {/* ربط الزر بفتح المودال */}
                <button 
                  onClick={() => setIsEnrollModalOpen(true)}
                  className="block w-full bg-[#330E78] text-white px-8 py-3 rounded-xl font-bold mt-2 hover:bg-[#250a58] transition"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>

          {/* Publishing Options & T&C */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold">Publishing Options</h3>
              <div className="flex gap-2"><input type="radio" checked className="accent-[#330E78]"/> <span>Submit for review (Recommended)</span></div>
              <div className="flex gap-2"><input type="radio" className="accent-[#330E78]"/> <span>Save as draft</span></div>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold">Terms & Conditions</h3>
              {['I confirm content belongs to me.', 'I agree to platform Terms.', 'I understand admin review.'].map((t, i) => (
                <div key={i} className="flex gap-2 items-center text-sm"><input type="checkbox" checked className="accent-[#330E78]"/> {t}</div>
              ))}
            </div>
          </div>
          
          {/* Footer Actions */}
          <div className="mt-8 flex justify-between border-t pt-6 relative">
            <Link href="/dashboardUser/create-course/pricing">
              <button className="px-8 py-3 rounded-xl border font-bold text-gray-600 hover:bg-gray-50 transition">← Back</button>
            </Link>
            <div className="flex gap-4">
               <button className="px-8 py-3 rounded-xl border border-[#330E78] text-[#330E78] font-bold hover:bg-[#F8F7FF] transition">Save Draft</button>
               <button className="px-8 py-3 rounded-xl bg-[#330E78] text-white font-bold flex items-center gap-2 hover:bg-[#250a58] transition">Submit for Review <Send size={16}/></button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 w-80">
          {/* What Students Will Get */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-sm mb-4">What Students Will Get</h3>
            <ul className="text-xs text-gray-600 space-y-3">
              {['Full lifetime access', 'Access on mobile and desktop', 'Certificate of completion', '30-day money-back guarantee'].map((item, i) => (
                <li key={i} className="flex gap-2"><Check size={14} className="text-[#330E78]"/> {item}</li>
              ))}
            </ul>
          </div>

          {/* Tips for a Great Course */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-sm mb-4">Tips for a Great Course</h3>
            <ul className="text-xs text-gray-600 space-y-3">
              {['Review your course content carefully.', 'Ensure all lessons are high quality.', 'Add a clear and compelling description.', 'Set a competitive price for your course.'].map((tip, i) => (
                <li key={i} className="flex gap-2"><Check size={14} className="text-[#330E78]"/> {tip}</li>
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

      {/* --- إضافة المودال هنا --- */}
      <EnrollModal isOpen={isEnrollModalOpen} onClose={() => setIsEnrollModalOpen(false)} />

    </div>
  );
}