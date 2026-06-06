"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Users, CheckCircle2, Clock3, XCircle, ChevronDown, CalendarDays, Filter, Eye, MoreVertical } from "lucide-react";

export default function ReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    api.get("/admin/reports")
      .then((res) => {
        setReports(res.data.reports);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading reports:", err);
        setLoading(false);
      });
  }, []);

  
  const handleStatusChange = async (id: number, status: string) => {
    try {
      await api.put(`/admin/reports/${id}`, { status });
      setReports(reports.map(r => r.id === id ? { ...r, status } : r));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const getTypeStyle = (type: string) => {
    switch (type) {
      case "Content": return "bg-[#F4EEFF] text-[#7C3AED]";
      case "Behavior": return "bg-[#FFF7E8] text-[#F59E0B]";
      case "Legal": return "bg-[#FFE8EE] text-[#FF4D6D]";
      case "Payment": return "bg-[#EAFBF1] text-[#22C55E]";
      default: return "bg-[#EEF2FF] text-[#6366F1]";
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "open": return "bg-[#FFE8EE] text-[#FF4D6D]";
      case "pending": return "bg-[#FFF7E8] text-[#F59E0B]";
      case "resolved": return "bg-[#EAFBF1] text-[#22C55E]";
      default: return "bg-[#E8F4FF] text-[#3B82F6]";
    }
  };

  if (loading) return <div className="p-20 text-center">Loading reports...</div>;

  return (
    <div className="w-full min-h-screen bg-[#F8F8FC] p-4 md:p-6 lg:p-8">
    
      
      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-[#F0F0F5] overflow-hidden">
       

        {/* Desktop Table */}
        <div className="hidden xl:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#F3F3F7] text-left">
                {["Report ID", "Report Title", "Reported By", "Course", "Type", "Status", "Date", "Actions"].map((head, i) => (
                  <th key={i} className="px-6 py-5 text-sm font-semibold text-[#6B6B88]">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-[#F7F7FA] hover:bg-[#FAFAFD] transition">
                  <td className="px-6 py-5 text-sm font-medium text-[#6B6B88]">RPT-{report.id}</td>
                  <td className="px-6 py-5">
                    <h3 className="text-sm font-semibold text-[#1E1B4B]">{report.reason}</h3>
                    <p className="text-xs text-[#8A8AA3] mt-1">{report.description}</p>
                  </td>
                  <td className="px-6 py-5 text-sm text-[#4B4B68]">{report.user.name}</td>
                  <td className="px-6 py-5 text-sm text-[#4B4B68]">{report.course.title}</td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-lg text-xs font-medium ${getTypeStyle("Content")}`}>
                      {report.reason}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <select 
                      value={report.status}
                      onChange={(e) => handleStatusChange(report.id, e.target.value)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium ${getStatusStyle(report.status)} bg-transparent cursor-pointer`}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="px-6 py-5 text-sm">{new Date(report.date || report.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-5">
                    <Eye size={18} className="cursor-pointer text-[#8A8AA3]" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}