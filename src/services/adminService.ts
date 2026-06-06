import { api } from "@/lib/api";

export const getAllReports = async () => {
  const { data } = await api.get("/admin/reports");
  return data.reports;
};

export const updateReportStatus = async (id: number, status: string) => {
  const { data } = await api.put(`/admin/reports/${id}`, { status });
  return data.report;
};