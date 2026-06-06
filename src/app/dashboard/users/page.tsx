"use client";

import { Eye, Pencil, Plus, Trash2 } from "lucide-react";

const users = [
  {
    name: "Ahmed Ali",
    role: "Student",
    email: "ahmed.ali@email.com",
    status: "Active",
    joined: "May 18, 2024",
    active: "2 hours ago",
  },
  {
    name: "Sara Mohamed",
    role: "Teacher",
    email: "sara.m@email.com",
    status: "Active",
    joined: "May 17, 2024",
    active: "1 hour ago",
  },
  {
    name: "Omar Khaled",
    role: "Student",
    email: "omar.k@email.com",
    status: "Inactive",
    joined: "May 16, 2024",
    active: "2 days ago",
  },
  {
    name: "Nouran Ahmed",
    role: "Teacher",
    email: "nouran.a@email.com",
    status: "Active",
    joined: "May 15, 2024",
    active: "3 hours ago",
  },
];

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-[#f7f7fb] p-4 md:p-6 xl:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E1E4B]">
            Users
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-[#8F90B5]">
            <span className="font-medium text-[#1E1E4B]">
              Dashboard
            </span>

            <span>{">"}</span>

            <span>Users</span>
          </div>
        </div>

        <button className="flex h-11 md:h-12 items-center justify-center gap-2 rounded-xl bg-[#6C3BFF] px-5 md:px-6 text-sm md:text-base text-white transition hover:opacity-90">
          <Plus size={18} />
          Add User
        </button>
      </div>

      {/* Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Users",
            number: "1,336",
            color: "bg-[#F1E9FF]",
            icon: "fa-users",
          },
          {
            title: "Students",
            number: "856",
            color: "bg-[#E8F8EE]",
            icon: "fa-user-graduate",
          },
          {
            title: "Teachers",
            number: "328",
            color: "bg-[#EAF2FF]",
            icon: "fa-chalkboard-user",
          },
          {
            title: "Admins",
            number: "152",
            color: "bg-[#FFF4E5]",
            icon: "fa-user-shield",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-[#ECECF3] bg-white p-5"
          >
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${item.color}`}
              >
                <i
                  className={`fa-solid ${item.icon} text-lg text-[#6C3BFF]`}
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p className="text-sm text-[#8F90B5]">
                  {item.title}
                </p>

                <h3 className="mt-1 text-3xl font-bold text-[#1E1E4B]">
                  {item.number}
                </h3>

                <p className="mt-1 text-sm text-[#22C55E]">
                  +12% from last month
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#ECECF3] bg-white p-4 lg:p-6">
        {/* Filters */}
        <div className="flex flex-col gap-3 md:flex-row">
          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none">
            <option>All Roles</option>
          </select>

          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none">
            <option>All Status</option>
          </select>

          <button className="h-12 rounded-xl border border-[#ECECF3] px-5 text-sm text-[#4B4B7B]">
            Joined Date
          </button>

          <button className="h-12 rounded-xl border border-[#ECECF3] px-5 text-sm text-[#4B4B7B]">
            Filter
          </button>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[950px]">
            <thead>
              <tr className="border-b border-[#ECECF3] text-left">
                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  User
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Role
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Email
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Status
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Joined Date
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Last Active
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={index}
                  className="border-b border-[#F4F4F8]"
                >
                  <td className="py-5">
                    <span className="font-medium text-[#1E1E4B]">
                      {user.name}
                    </span>
                  </td>

                  <td>
                    <span className="rounded-lg bg-[#F3EEFF] px-3 py-1 text-sm text-[#6C3BFF]">
                      {user.role}
                    </span>
                  </td>

                  <td className="text-sm text-[#6B6C8E]">
                    {user.email}
                  </td>

                  <td>
                    <span
                      className={`rounded-lg px-3 py-1 text-sm ${
                        user.status === "Active"
                          ? "bg-[#EAF8EE] text-[#22C55E]"
                          : "bg-[#FFF0F0] text-[#EF4444]"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="text-sm text-[#6B6C8E]">
                    {user.joined}
                  </td>

                  <td className="text-sm text-[#6B6C8E]">
                    {user.active}
                  </td>

                  <td>
                    <div className="flex items-center gap-4">
                      <Eye
                        size={18}
                        className="cursor-pointer text-[#6B6C8E]"
                      />

                      <Pencil
                        size={18}
                        className="cursor-pointer text-[#6C3BFF]"
                      />

                      <Trash2
                        size={18}
                        className="cursor-pointer text-[#FF4D4F]"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-[#8F90B5]">
            Showing 1 to 5 of 25 users
          </p>

          <div className="flex items-center gap-3">
            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              {"<"}
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6C3BFF] text-white">
              1
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              2
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              3
            </button>

            <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}