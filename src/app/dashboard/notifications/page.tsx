"use client";

import {
  Bell,
  GraduationCap,
  UserPlus,
  CreditCard,
  Star,
  Flag,
  Megaphone,
  FileText,
  MoreVertical,
  Check,
  Filter,
  Mail,
  Settings2,
  BookOpen,
  Wallet,
  ChevronRight,
} from "lucide-react";

const notifications = [
  {
    title: "New Course Published",
    desc: 'The course "Python for Beginners" has been published successfully.',
    time: "10:30 AM",
    icon: <GraduationCap size={24} />,
    bg: "bg-[#F4EEFF]",
    iconColor: "text-[#6D28D9]",
    active: true,
  },
  {
    title: "New Student Registered",
    desc: "Sara Ali has registered as a new student.",
    time: "09:15 AM",
    icon: <UserPlus size={24} />,
    bg: "bg-[#ECFDF3]",
    iconColor: "text-[#22C55E]",
    active: true,
  },
  {
    title: "New Payment Received",
    desc: "A payment of $120.00 has been received from Omar Khaled.",
    time: "08:45 AM",
    icon: <CreditCard size={24} />,
    bg: "bg-[#FFF7E8]",
    iconColor: "text-[#F59E0B]",
    active: true,
  },
  {
    title: "New Review Received",
    desc: 'Ahmad Ali left a 5-star review for "UI/UX Design Basics".',
    time: "Yesterday, 07:20 PM",
    icon: <Star size={24} />,
    bg: "bg-[#FFF0F3]",
    iconColor: "text-[#FF4D6D]",
    active: true,
  },
  {
    title: "New Report Submitted",
    desc: "A new report has been submitted by Lisa Mohamed.",
    time: "Yesterday, 04:05 PM",
    icon: <Flag size={24} />,
    bg: "bg-[#EEF6FF]",
    iconColor: "text-[#3B82F6]",
    active: true,
  },
  {
    title: "System Update",
    desc:
      "System will be under maintenance on May 20, 2024 from 12:00 AM to 02:00 AM.",
    time: "May 16, 2024",
    icon: <Bell size={24} />,
    bg: "bg-[#F4EEFF]",
    iconColor: "text-[#6D28D9]",
    active: false,
  },
  {
    title: "Course Enrollment",
    desc: 'Menna Abdallah has enrolled in "Graphic Design" course.',
    time: "May 16, 2024",
    icon: <FileText size={24} />,
    bg: "bg-[#ECFDF3]",
    iconColor: "text-[#22C55E]",
    active: false,
  },
  {
    title: "Announcement Sent",
    desc:
      '"New Discounts Available!" announcement has been sent to all users.',
    time: "May 15, 2024",
    icon: <Megaphone size={24} />,
    bg: "bg-[#FFF7E8]",
    iconColor: "text-[#F59E0B]",
    active: false,
  },
];

const overviewCards = [
  {
    title: "Total Notifications",
    value: "42",
    percent: "+15%",
    icon: <Bell size={24} />,
    bg: "bg-[#6D28D9]",
    text: "text-[#22C55E]",
  },
  {
    title: "Unread Notifications",
    value: "3",
    percent: "-25%",
    icon: <Mail size={24} />,
    bg: "bg-[#22C55E]",
    text: "text-[#EF4444]",
  },
  {
    title: "Sent Notifications",
    value: "39",
    percent: "+18%",
    icon: <Megaphone size={24} />,
    bg: "bg-[#FBBF24]",
    text: "text-[#22C55E]",
  },
  {
    title: "Deleted Notifications",
    value: "7",
    percent: "+5%",
    icon: <FileText size={24} />,
    bg: "bg-[#FF4D6D]",
    text: "text-[#22C55E]",
  },
];

const settings = [
  {
    title: "Email Notifications",
    desc: "Receive notifications via email",
    icon: <Bell size={18} />,
  },
  {
    title: "System Notifications",
    desc: "Show notifications in the system",
    icon: <Settings2 size={18} />,
  },
  {
    title: "New Enrollments",
    desc: "Notify about new course enrollments",
    icon: <BookOpen size={18} />,
  },
  {
    title: "Payments",
    desc: "Notify about new payments",
    icon: <Wallet size={18} />,
  },
];

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-[#F8F8FC] p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[32px] font-bold text-[#1E1B4B]">
            Notifications
          </h1>

          <div className="flex items-center gap-2 mt-2 text-sm text-[#8A8AA3]">
            <span>Dashboard</span>
            <span>{">"}</span>
            <span className="text-[#1E1B4B]">Notifications</span>
          </div>
        </div>

        <button className="h-[48px] px-6 rounded-xl bg-[#6D28D9] text-white font-medium hover:bg-[#5B21B6] transition">
          Send Notification
        </button>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        {/* Left */}
        <div className="bg-white rounded-2xl border border-[#F0F0F5] overflow-hidden">
          {/* Top Bar */}
          <div className="p-5 border-b border-[#F2F2F7] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-8">
              <button className="text-[#6D28D9] font-semibold border-b-2 border-[#6D28D9] pb-3">
                All Notifications
              </button>

              <button className="text-[#1E1B4B] font-medium flex items-center gap-2">
                Unread
                <span className="w-6 h-6 rounded-full bg-[#F3F4F6] text-xs flex items-center justify-center">
                  3
                </span>
              </button>

              <button className="text-[#1E1B4B] font-medium">Sent</button>
            </div>

            <div className="flex items-center gap-3">
              <button className="h-[45px] px-5 rounded-xl border border-[#ECECF2] flex items-center gap-2 text-sm font-medium text-[#1E1B4B]">
                <Check size={16} />
                Mark all as read
              </button>

              <button className="h-[45px] px-5 rounded-xl border border-[#ECECF2] flex items-center gap-2 text-sm font-medium text-[#1E1B4B]">
                <Filter size={16} />
                Filter
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div>
            {notifications.map((item, index) => (
              <div
                key={index}
                className="px-5 py-6 border-b border-[#F5F5F8] hover:bg-[#FAFAFD] transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className={`w-[56px] h-[56px] rounded-full flex items-center justify-center ${item.bg}`}
                    >
                      <div className={item.iconColor}>{item.icon}</div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-[18px] font-semibold text-[#1E1B4B]">
                        {item.title}
                      </h3>

                      <p className="text-sm text-[#6B6B88] mt-1 leading-[24px]">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="text-sm text-[#6B6B88] whitespace-nowrap">
                      {item.time}
                    </span>

                    <div
                      className={`w-3 h-3 rounded-full ${
                        item.active
                          ? "bg-[#6D28D9]"
                          : "bg-[#C4C4D4]"
                      }`}
                    />

                    <MoreVertical
                      size={18}
                      className="text-[#6B6B88] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#8A8AA3]">
              Showing 1 to 8 of 42 notifications
            </p>

            <div className="flex items-center gap-2">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  className={`w-10 h-10 rounded-xl text-sm font-medium ${
                    page === 1
                      ? "bg-[#6D28D9] text-white"
                      : "border border-[#ECECF2] text-[#1E1B4B]"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button className="w-10 h-10 rounded-xl border border-[#ECECF2]">
                ...
              </button>

              <button className="w-10 h-10 rounded-xl border border-[#ECECF2]">
                6
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Overview */}
          <div className="bg-white rounded-2xl border border-[#F0F0F5] p-5">
            <h3 className="text-[24px] font-bold text-[#1E1B4B] mb-5">
              Notification Overview
            </h3>

            <div className="space-y-4">
              {overviewCards.map((card, index) => (
                <div
                  key={index}
                  className="border border-[#F0F0F5] rounded-2xl p-4"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-[56px] h-[56px] rounded-full flex items-center justify-center text-white ${card.bg}`}
                    >
                      {card.icon}
                    </div>

                    <div>
                      <h4 className="text-sm text-[#6B6B88] font-medium">
                        {card.title}
                      </h4>

                      <h2 className="text-[32px] font-bold text-[#1E1B4B]">
                        {card.value}
                      </h2>

                      <p className={`text-sm mt-1 ${card.text}`}>
                        {card.percent}
                        <span className="text-[#8A8AA3] ml-1">
                          from last week
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl border border-[#F0F0F5] p-5">
            <h3 className="text-[24px] font-bold text-[#1E1B4B] mb-5">
              Notification Settings
            </h3>

            <div className="space-y-6">
              {settings.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-[#6D28D9] mt-1">{item.icon}</div>

                    <div>
                      <h4 className="text-sm font-semibold text-[#1E1B4B]">
                        {item.title}
                      </h4>

                      <p className="text-xs text-[#8A8AA3] mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Toggle */}
                  <button className="w-[48px] h-[28px] bg-[#6D28D9] rounded-full relative">
                    <div className="w-[22px] h-[22px] bg-white rounded-full absolute top-[3px] right-[3px]" />
                  </button>
                </div>
              ))}
            </div>

            {/* Bottom Button */}
            <button className="mt-8 w-full h-[54px] rounded-2xl border border-[#ECECF2] flex items-center justify-between px-5 text-[#6D28D9] font-semibold">
              Manage Notification Preferences
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}