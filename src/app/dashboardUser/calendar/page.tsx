"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";


const EventCard = ({ event, type }: { event: any, type: 'session' | 'event' }) => {
  const getStyle = () => {
    if (type === 'session') return 'bg-gradient-to-br from-[#602AEA] to-[#9D50FF] text-white shadow-lg shadow-[#602AEA]/20';
    return 'bg-white border-l-4 border-[#602AEA] text-[#141033] shadow-sm';
  };

  return (
    <div className={`p-2 mb-2 rounded-lg cursor-pointer hover:scale-[1.02] transition-transform duration-200 ${getStyle()}`}>
      <div className="flex justify-between items-start mb-1">
        <h4 className="text-[10px] font-bold truncate">{event.title}</h4>
        {type === 'session' && <i className="fa-solid fa-video text-[9px]"></i>}
      </div>
      <p className="text-[9px] opacity-90 truncate mb-1">{event.subtitle || event.partner_name}</p>
      <div className="flex items-center gap-1 text-[8px] opacity-75">
        <i className="fa-regular fa-clock"></i>
        <span>{new Date(event.starts_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
    </div>
  );
};

export default function CalendarPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/calendar?view=month")
      .then((res) => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading calendar data:", err));
  }, []);

  if (loading) return <div className="p-10 text-center text-[#602AEA] font-bold">Loading Calendar...</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-6 w-full max-w-[1600px] mx-auto bg-[#F9FAFB] min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-[#141033]">Calendar</h1>
        <p className="text-gray-500 text-sm">Manage your sessions, deadlines, and learning schedule.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        {/* Main Calendar Grid */}
        <div className="xl:col-span-3 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="grid grid-cols-7 border-l border-t border-gray-100 rounded-xl overflow-hidden">
            {[...Array(30)].map((_, i) => {
              const day = i + 1;
              const dayEvents = data.events?.filter((e: any) => new Date(e.starts_at).getDate() === day) || [];
              const daySessions = data.sessions?.filter((s: any) => new Date(s.starts_at).getDate() === day) || [];

              return (
                <div key={day} className="min-h-[140px] p-2 border-r border-b border-gray-100 bg-white hover:bg-gray-50 transition">
                  <span className="text-[11px] font-bold text-gray-400 block mb-2">{day}</span>
                  {dayEvents.map((e: any) => <EventCard key={e.id} event={e} type="event" />)}
                  {daySessions.map((s: any) => <EventCard key={s.id} event={s} type="session" />)}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar (Upcoming Sessions) */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-[#141033] text-sm mb-5">Upcoming Sessions</h3>
            <div className="flex flex-col gap-3">
              {data.upcoming_sessions?.map((session: any) => (
                <div key={session.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition">
                  <div className="w-9 h-9 rounded-full bg-[#602AEA]/10 text-[#602AEA] flex items-center justify-center text-xs font-bold">
                    {session.partner_name?.charAt(0) || "S"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#141033] truncate">{session.title}</p>
                    <p className="text-[10px] text-gray-500 truncate">with {session.partner_name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}