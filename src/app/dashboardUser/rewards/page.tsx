"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function RewardsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    api.get("/rewards")
      .then((res) => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading rewards:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center text-[#602AEA] font-bold">Loading Rewards...</div>;

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-6 w-full max-w-[1600px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#141033] mb-2">Rewards</h1>
        <p className="text-gray-500 text-sm">Learn, teach and engage to earn points and unlock amazing rewards.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        <div className="xl:col-span-2 flex flex-col gap-6 min-w-0">
          
          {/* Hero Card (Dynamic) */}
          <div className="bg-gradient-to-r from-[#1E174E] to-[#2B1D71] rounded-2xl p-8 shadow-lg flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-white/70 text-xs font-medium mb-2">Your Total Points</p>
              <h2 className="text-white text-4xl font-bold">{data.total_points}</h2>
              <p className="text-[#A274FF] text-[11px] font-medium mt-3 bg-[#602AEA]/20 px-3 py-1 rounded-full">
                +{data.weekly_points} this week
              </p>
            </div>

            {/* Progress Bar */}
            <div className="flex-1 w-full max-w-md">
              <p className="text-white/70 text-xs font-medium mb-2">Points to Next Reward ({data.next_reward?.title})</p>
              <div className="h-2 w-full bg-[#141033] rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-green-400 rounded-full" 
                  style={{ width: `${Math.min(100, (data.total_points / (data.next_reward?.points || 1)) * 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Level Badge */}
            <div className="text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-2xl border-4 border-[#2B1D71] mb-2">
                 <i className="fa-solid fa-star"></i>
              </div>
              <h4 className="text-white font-bold text-sm">{data.current_level.name}</h4>
            </div>
          </div>

          {/* How to Earn */}
          <div>
            <h3 className="font-bold text-[#141033] text-base mb-4">How You Earn Points</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.how_you_earn.map((item: any, i: number) => (
                <div key={i} className="bg-white p-4 rounded-xl border shadow-sm">
                  <h4 className="font-bold text-sm">{item.title}</h4>
                  <p className="text-[11px] text-gray-500">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <h3 className="font-bold text-[#141033] text-sm mb-5">Recent Redemptions</h3>
            <div className="flex flex-col gap-3">
              {data.redemptions.map((red: any) => (
                <div key={red.id} className="flex justify-between items-center text-sm border-b pb-2">
                  <span>{red.title}</span>
                  <span className="font-bold text-green-600">-{red.points} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}