"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Star, ThumbsUp, Meh, ThumbsDown, ChevronDown, Filter, Eye, Trash2, CheckCircle2, XCircle } from "lucide-react";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // جلب التقييمات من الـ API
    api.get("/reviews")
      .then((res) => {
        setReviews(res.data.reviews);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading reviews:", err);
        setLoading(false);
      });
  }, []);

  // دالة النجوم الديناميكية
  const renderStars = (count: number) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={14} className={star <= count ? "fill-[#FBBF24] text-[#FBBF24]" : "text-[#E5E7EB]"} />
      ))}
    </div>
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Approved": return "bg-[#EAFBF1] text-[#22C55E]";
      case "Pending": return "bg-[#FFF7E8] text-[#F59E0B]";
      case "Rejected": return "bg-[#FFF0F3] text-[#FF4D6D]";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8FC] p-4 lg:p-6">
      {/* ... الهيدر والكاردات تبقى كما هي ... */}
      
      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-[#F0F0F5] overflow-hidden">
        <div className="hidden xl:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FAFAFD] border-b border-[#F0F0F5]">
              <tr>
                {["Reviewer", "Course", "Rating", "Review", "Date", "Status", "Actions"].map((head, i) => (
                  <th key={i} className="text-left px-6 py-5 text-sm font-semibold text-[#6B6B88]">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="text-center py-10">Loading reviews...</td></tr>
              ) : (
                reviews.map((item) => (
                  <tr key={item.id} className="border-b border-[#F5F5F8] hover:bg-[#FAFAFD]">
                    <td className="px-6 py-5">
                      <h3 className="text-sm font-semibold text-[#1E1B4B]">{item.user.name}</h3>
                      <p className="text-xs text-[#8A8AA3] mt-1">{item.user.email}</p>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-[#1E1B4B]">{item.course.title}</td>
                    <td className="px-6 py-5">{renderStars(item.rating)}</td>
                    <td className="px-6 py-5 text-sm text-[#4B4B68] max-w-[260px]">{item.comment}</td>
                    <td className="px-6 py-5 text-sm">{new Date(item.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-lg text-xs font-medium ${getStatusStyle(item.status || "Pending")}`}>
                        {item.status || "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <Eye size={18} className="text-[#6D28D9] cursor-pointer" />
                        <Trash2 size={18} className="text-[#FF4D6D] cursor-pointer" />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}