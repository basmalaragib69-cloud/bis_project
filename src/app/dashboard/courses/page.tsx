"use client";

import {
  Eye,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";

const courses = [
  {
    course: "Python for Beginners",
    level: "Beginner Level",
    instructor: "John Doe",
    category: "Programming",
    status: "Published",
    students: "1,240",
    rating: "4.8",
    date: "May 18, 2024",
  },
  {
    course: "UI/UX Design Basics",
    level: "Beginner Level",
    instructor: "Sara Ali",
    category: "Design",
    status: "Published",
    students: "850",
    rating: "4.7",
    date: "May 17, 2024",
  },
  {
    course: "English for Business",
    level: "Intermediate Level",
    instructor: "Mike Smith",
    category: "Language",
    status: "Pending",
    students: "320",
    rating: "4.6",
    date: "May 16, 2024",
  },
  {
    course: "Data Structures",
    level: "Advanced Level",
    instructor: "Ahmed Yasser",
    category: "Programming",
    status: "Published",
    students: "150",
    rating: "4.9",
    date: "May 15, 2024",
  },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-[#f7f7fb] p-4 md:p-6 xl:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E1E4B]">
            Courses
          </h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-[#8F90B5]">
            <span className="font-medium text-[#1E1E4B]">
              Dashboard
            </span>

            <span>{">"}</span>

            <span>Courses</span>
          </div>
        </div>

        <button className="flex h-11 md:h-12 items-center justify-center gap-2 rounded-xl bg-[#6C3BFF] px-5 md:px-6 text-sm md:text-base text-white transition hover:opacity-90">
          <Plus size={18} />
          Add Course
        </button>
      </div>

      {/* Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Courses",
            number: "120",
            color: "bg-[#F1E9FF]",
            percent: "+5%",
            icon: "fa-book-open",
          },
          {
            title: "Published Courses",
            number: "98",
            color: "bg-[#E8F8EE]",
            percent: "+7%",
            icon: "fa-circle-check",
          },
          {
            title: "Pending Courses",
            number: "14",
            color: "bg-[#FFF4E5]",
            percent: "-3%",
            icon: "fa-clock",
          },
          {
            title: "Rejected Courses",
            number: "8",
            color: "bg-[#FFE9EE]",
            percent: "-2%",
            icon: "fa-circle-xmark",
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

                <p
                  className={`mt-1 text-sm ${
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
        <div className="flex flex-col gap-3 lg:flex-row">
          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none lg:w-[220px]">
            <option>All Categories</option>
          </select>

          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none lg:w-[220px]">
            <option>All Instructors</option>
          </select>

          <select className="h-12 rounded-xl border border-[#ECECF3] px-4 text-sm text-[#4B4B7B] outline-none lg:w-[220px]">
            <option>All Status</option>
          </select>

          <button className="h-12 rounded-xl border border-[#ECECF3] px-5 text-sm text-[#4B4B7B] lg:w-[140px]">
            Filter
          </button>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="border-b border-[#ECECF3] text-left">
                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Course
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Instructor
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Category
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Status
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Students
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Rating
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Created At
                </th>

                <th className="pb-4 text-sm font-medium text-[#8F90B5]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {courses.map((course, index) => (
                <tr
                  key={index}
                  className="border-b border-[#F4F4F8]"
                >
                  <td className="py-5">
                    <div>
                      <h3 className="font-semibold text-[#1E1E4B]">
                        {course.course}
                      </h3>

                      <p className="mt-1 text-sm text-[#8F90B5]">
                        {course.level}
                      </p>
                    </div>
                  </td>

                  <td className="text-sm font-medium text-[#1E1E4B]">
                    {course.instructor}
                  </td>

                  <td className="text-sm text-[#6B6C8E]">
                    {course.category}
                  </td>

                  <td>
                    <span
                      className={`rounded-lg px-3 py-1 text-sm ${
                        course.status === "Published"
                          ? "bg-[#EAF8EE] text-[#22C55E]"
                          : "bg-[#FFF4E5] text-[#F59E0B]"
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>

                  <td className="text-sm text-[#1E1E4B]">
                    {course.students}
                  </td>

                  <td>
                    <div className="flex items-center gap-1 text-sm font-medium text-[#1E1E4B]">
                      <Star
                        size={16}
                        className="fill-yellow-400 text-yellow-400"
                      />

                      {course.rating}
                    </div>
                  </td>

                  <td className="text-sm text-[#6B6C8E]">
                    {course.date}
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
            Showing 1 to 4 of 120 courses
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