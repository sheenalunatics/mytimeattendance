"use client";

import { useState, useEffect } from "react";
import SearchForm from "@/components/SearchForm";
import ResultsTable from "@/components/ResultsTable";
import { AuthLogRecord, SearchFormData, SearchFilters } from "@/types";

export default function HomePage() {
  const [authLogs, setAuthLogs] = useState<AuthLogRecord[]>([]);
  const [filters, setFilters] = useState<SearchFilters | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const response = await fetch("/api/filters");
        if (response.ok) {
          const result = await response.json();
          setFilters(result.data);
        } else {
          throw new Error("Failed to load filters");
        }
      } catch (err) {
        setError("ไม่สามารถโหลดตัวกรองได้");
        console.error("Error loading filters:", err);
      }
    };

    loadFilters();
  }, []);

  const handleSearch = async (formData: SearchFormData) => {
    setLoading(true);
    setError(null);

    try {
      const searchParams = new URLSearchParams();
      if (formData.startDate) searchParams.set("startDate", formData.startDate);
      if (formData.endDate) searchParams.set("endDate", formData.endDate);
      if (formData.userId && formData.userId !== "all")
        searchParams.set("userId", formData.userId);
      if (formData.department && formData.department !== "all")
        searchParams.set("department", formData.department);

      const response = await fetch(`/api/auth-logs?${searchParams.toString()}`);

      if (response.ok) {
        const result = await response.json();
        setAuthLogs(result.data);
      } else {
        const errorResult = await response.json();
        throw new Error(errorResult.error || "Failed to fetch auth logs");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาดที่ไม่คาดคิด"
      );
      setAuthLogs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            ระบบบันทึกเวลาทำงาน
          </h1>
          <p className="mt-2 text-gray-600">ค้นหาและกรองข้อมูลการเข้าออก</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">ค้นหาข้อมูล</h2>
          </div>
          <div className="p-6">
            {filters ? (
              <SearchForm
                onSearch={handleSearch}
                filters={filters}
                loading={loading}
              />
            ) : (
              <div className="flex justify-center py-8">
                <div className="text-gray-500">กำลังโหลด...</div>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">ข้อผิดพลาด</h3>
                <div className="mt-2 text-sm text-red-700">{error}</div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              รายการบันทึกเวลา
              {authLogs.length > 0 && (
                <span className="ml-2 text-sm text-gray-500">
                  ({authLogs.length} รายการ)
                </span>
              )}
            </h2>
          </div>
          <div className="p-6">
            <ResultsTable data={authLogs} loading={loading} />
          </div>
        </div>
      </main>
    </div>
  );
}
