"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ExchangePage() {
  const [matches, setMatches] = useState<any[]>([]);
  const [overview, setOverview] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // جلب البيانات من الـ Backend
    const fetchData = async () => {
      try {
        const [matchesRes, overviewRes] = await Promise.all([
          api.get("/exchange/matches"),
          api.get("/exchange/overview")
        ]);
        setMatches(matchesRes.data.data);
        setOverview(overviewRes.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Error loading exchange data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading exchange data...</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-6 w-full max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#141033] mb-2">Exchange</h1>
        <p className="text-gray-500 text-sm mb-6">Connect, teach, learn, and grow together.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Top Matches */}
        <div className="xl:col-span-2 flex flex-col gap-6 min-w-0">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-[#141033] font-bold text-lg mb-5">Top Matches for You</h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {matches.map((match: any) => (
                <div key={match.user.id} className="bg-white border border-gray-100 rounded-2xl p-4 min-w-[240px] shadow-sm flex flex-col">
                  <h4 className="font-bold text-sm">{match.user.name}</h4>
                  <p className="text-xs text-gray-500 mb-2">Score: {match.score}</p>
                  <div className="text-xs space-y-1">
                    <p>Teach: {match.they_teach.map((s:any) => s.name).join(", ")}</p>
                    <p>Learn: {match.they_learn.map((s:any) => s.name).join(", ")}</p>
                  </div>
                  <button className="mt-4 w-full bg-[#602AEA] text-white text-xs font-bold py-2 rounded-xl">Match</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Overview (الربط مع overview()) */}
        {overview && (
          <div className="xl:col-span-1 flex flex-col gap-6 min-w-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-[#141033] mb-5">Exchange Overview</h3>
              <div className="flex flex-col gap-5">
                <StatItem label="Total Matches" value={overview.total_matches} icon="fa-user-group" />
                <StatItem label="Pending Requests" value={overview.pending_requests} icon="fa-file-lines" />
                <StatItem label="Skills Can Teach" value={overview.skills_can_teach} icon="fa-chalkboard-user" />
                <StatItem label="Skills Want Learn" value={overview.skills_want_to_learn} icon="fa-book-open" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// مكون فرعي صغير لتقليل التكرار
function StatItem({ label, value, icon }: { label: string, value: number, icon: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#602AEA] flex items-center justify-center shrink-0">
        <i className={`fa-solid ${icon}`}></i>
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-bold text-[#141033] text-lg">{value}</p>
      </div>
    </div>
  );
}