"use client";

import { Eye, Plus } from "lucide-react";

const payments = [
  {
    id: "TXN-2024-0001",
    user: "Ahmed Ali",
    email: "ahmed.ali@email.com",
    course: "Python for Beginners",
    amount: "$50.00",
    egp: "EGP 1,500",
    method: "Visa",
    card: "**** 4242",
    status: "Completed",
    date: "May 18, 2024",
    time: "10:30 AM",
  },
  {
    id: "TXN-2024-0002",
    user: "Sara Mohamed",
    email: "sara.m@email.com",
    course: "UI/UX Design Basics",
    amount: "$50.00",
    egp: "EGP 1,500",
    method: "Mastercard",
    card: "**** 8888",
    status: "Completed",
    date: "May 18, 2024",
    time: "09:15 AM",
  },
  {
    id: "TXN-2024-0003",
    user: "Omar Khaled",
    email: "omar.k@email.com",
    course: "English for Business",
    amount: "$50.00",
    egp: "EGP 1,500",
    method: "Instapay",
    card: "Instapay",
    status: "Pending",
    date: "May 18, 2024",
    time: "08:45 AM",
  },
  {
    id: "TXN-2024-0004",
    user: "Nouran Ahmed",
    email: "nouran.a@email.com",
    course: "Data Structures",
    amount: "$50.00",
    egp: "EGP 1,500",
    method: "Fawry",
    card: "Fawry",
    status: "Completed",
    date: "May 17, 2024",
    time: "07:20 PM",
  },
  {
    id: "TXN-2024-0005",
    user: "Mohamed Salah",
    email: "m.salah@email.com",
    course: "German Language",
    amount: "$50.00",
    egp: "EGP 1,500",
    method: "Visa",
    card: "**** 1234",
    status: "Failed",
    date: "May 17, 2024",
    time: "05:10 PM",
  },
];

export default function PaymentsPage() {
  return (
    <div className="min-h-screen bg-[#f7f7fb] p-4 md:p-6 xl:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E1E4B]">
            Payments
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-[#8F90B5]">
            <span className="font-medium text-[#1E1E4B]">
              Dashboard
            </span>

            <span>{">"}</span>

            <span>Payments</span>
          </div>
        </div>

        <button className="flex h-11 md:h-12 items-center justify-center gap-2 rounded-xl bg-[#6C3BFF] px-5 md:px-6 text-sm md:text-base text-white transition hover:opacity-90">
          <Plus size={18} />
          New Payment
        </button>
      </div>

      {/* Cards */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-5">
        {[
          {
            title: "Total Revenue",
            number: "$12,560",
            percent: "+10%",
            color: "bg-[#F1E9FF]",
            icon: "fa-wallet",
          },
          {
            title: "Successful Payments",
            number: "256",
            percent: "+12%",
            color: "bg-[#E8F8EE]",
            icon: "fa-circle-check",
          },
          {
            title: "Pending Payments",
            number: "18",
            percent: "-5%",
            color: "bg-[#FFF4E5]",
            icon: "fa-clock",
          },
          {
            title: "Failed Payments",
            number: "7",
            percent: "-2%",
            color: "bg-[#FFE9EE]",
            icon: "fa-circle-xmark",
          },
          {
            title: "Refunds",
            number: "$320",
            percent: "+8%",
            color: "bg-[#EFE9FF]",
            icon: "fa-dollar-sign",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-[#ECECF3] bg-white p-4 md:p-5"
          >
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div
                className={`flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-full ${item.color}`}
              >
                <i
                  className={`fa-solid ${item.icon} text-[#6C3BFF] text-base md:text-lg`}
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p className="text-xs md:text-sm text-[#8F90B5] leading-5">
                  {item.title}
                </p>

                <h3 className="mt-1 text-2xl md:text-3xl font-bold text-[#1E1E4B]">
                  {item.number}
                </h3>

                <p
                  className={`mt-1 text-xs md:text-sm ${
                    item.percent.includes("-")
                      ? "text-red-500"
                      : "text-[#22C55E]"
                  }`}
                >
                  {item.percent} from last week
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#ECECF3] bg-white p-4 lg:p-6">
        {/* Filters */}
        <div className="flex flex-col gap-3 xl:flex-row">
          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none xl:w-[220px]">
            <option>All Status</option>
          </select>

          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none xl:w-[220px]">
            <option>All Payment Methods</option>
          </select>

          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none xl:w-[220px]">
            <option>All Courses</option>
          </select>

          <button className="h-12 rounded-xl border border-[#ECECF3] px-5 text-sm text-[#4B4B7B] xl:w-[140px]">
            Filter
          </button>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="border-b border-[#ECECF3] text-left">
                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Transaction ID
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  User
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Course
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Amount
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Payment Method
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Status
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Date & Time
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment, index) => (
                <tr
                  key={index}
                  className="border-b border-[#F4F4F8]"
                >
                  <td className="py-5 text-sm font-medium text-[#1E1E4B]">
                    {payment.id}
                  </td>

                  <td>
                    <div>
                      <h3 className="font-medium text-[#1E1E4B]">
                        {payment.user}
                      </h3>

                      <p className="mt-1 text-sm text-[#8F90B5]">
                        {payment.email}
                      </p>
                    </div>
                  </td>

                  <td className="text-sm text-[#1E1E4B]">
                    {payment.course}
                  </td>

                  <td>
                    <div>
                      <h3 className="font-medium text-[#1E1E4B]">
                        {payment.amount}
                      </h3>

                      <p className="text-sm text-[#8F90B5]">
                        {payment.egp}
                      </p>
                    </div>
                  </td>

                  <td>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#1E1E4B]">
                        {payment.method}
                      </span>

                      <span className="text-sm text-[#8F90B5]">
                        {payment.card}
                      </span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`rounded-lg px-3 py-1 text-sm ${
                        payment.status === "Completed"
                          ? "bg-[#EAF8EE] text-[#22C55E]"
                          : payment.status === "Pending"
                          ? "bg-[#FFF4E5] text-[#F59E0B]"
                          : "bg-[#FFE9EE] text-[#EF4444]"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>

                  <td>
                    <div>
                      <h3 className="text-sm font-medium text-[#1E1E4B]">
                        {payment.date}
                      </h3>

                      <p className="mt-1 text-sm text-[#8F90B5]">
                        {payment.time}
                      </p>
                    </div>
                  </td>

                  <td>
                    <button>
                      <Eye
                        size={18}
                        className="cursor-pointer text-[#6C3BFF]"
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-[#8F90B5]">
            Showing 1 to 5 of 256 payments
          </p>

          <div className="flex items-center gap-3">
            <button className="h-10 w-10 rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              {"<"}
            </button>

            <button className="h-10 w-10 rounded-xl bg-[#6C3BFF] text-white">
              1
            </button>

            <button className="h-10 w-10 rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              2
            </button>

            <button className="h-10 w-10 rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              3
            </button>

            <button className="h-10 w-10 rounded-xl border border-[#ECECF3] text-[#6B6C8E]">
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}