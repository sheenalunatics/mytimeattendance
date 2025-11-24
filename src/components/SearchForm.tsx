"use client";

import { useState, useEffect } from "react";
import Select from "react-select";
import { SearchFormData, SearchFilters, FilterOption } from "@/types";
import { isValidDateRange } from "@/lib/utils";
import { getTodayThailand } from "@/lib/date-utils";

interface SearchFormProps {
  onSearch: (data: SearchFormData) => void;
  filters: SearchFilters;
  loading: boolean;
}

export default function SearchForm({
  onSearch,
  filters,
  loading,
}: SearchFormProps) {
  const today = getTodayThailand();

  const [formData, setFormData] = useState<SearchFormData>({
    startDate: today,
    endDate: today,
    userId: "10100388",
    department: "เทคโนโลยีสารสนเทศ",
  });

  const [validationError, setValidationError] = useState<string>("");

  useEffect(() => {
    // Auto-search on component mount with today's date
    onSearch(formData);
  }, []);

  const handleInputChange = (field: keyof SearchFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setValidationError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.startDate && formData.endDate) {
      if (!isValidDateRange(formData.startDate, formData.endDate)) {
        setValidationError("วันที่สิ้นสุดต้องมากกว่าหรือเท่ากับวันที่เริ่มต้น");
        return;
      }
    }

    if (
      !formData.startDate &&
      !formData.endDate &&
      formData.userId === "all" &&
      formData.department === "all"
    ) {
      setValidationError("กรุณาเลือกเงื่อนไขการค้นหาอย่างน้อย 1 รายการ");
      return;
    }

    onSearch(formData);
  };

  const handleReset = () => {
    const resetData = {
      startDate: today,
      endDate: today,
      userId: "all",
      department: "all",
    };
    setFormData(resetData);
    setValidationError("");
    onSearch(resetData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="startDate"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            วันที่เริ่มต้น
          </label>
          <input
            type="date"
            id="startDate"
            value={formData.startDate}
            onChange={(e) => handleInputChange("startDate", e.target.value)}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          />
        </div>

        <div>
          <label
            htmlFor="endDate"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            วันที่สิ้นสุด
          </label>
          <input
            type="date"
            id="endDate"
            value={formData.endDate}
            onChange={(e) => handleInputChange("endDate", e.target.value)}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="userId"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            ผู้ใช้งาน
          </label>
          <Select
            id="userId"
            value={filters.users.find((user) => user.value === formData.userId)}
            onChange={(option) =>
              handleInputChange("userId", option?.value || "all")
            }
            options={filters.users}
            isSearchable={true}
            isClearable={false}
            placeholder="เลือกผู้ใช้งาน..."
            className="react-select-container"
            classNamePrefix="react-select"
            styles={{
              control: (base) => ({
                ...base,
                borderColor: "#d1d5db",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                "&:hover": {
                  borderColor: "#3b82f6",
                },
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#3b82f6"
                  : state.isFocused
                  ? "#dbeafe"
                  : "white",
                color: state.isSelected ? "white" : "#111827",
              }),
            }}
          />
        </div>

        <div>
          <label
            htmlFor="department"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            แผนก
          </label>
          <Select
            id="department"
            value={filters.departments.find(
              (dept) => dept.value === formData.department
            )}
            onChange={(option) =>
              handleInputChange("department", option?.value || "all")
            }
            options={filters.departments}
            isSearchable={true}
            isClearable={false}
            placeholder="เลือกแผนก..."
            className="react-select-container"
            classNamePrefix="react-select"
            styles={{
              control: (base) => ({
                ...base,
                borderColor: "#d1d5db",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                "&:hover": {
                  borderColor: "#3b82f6",
                },
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#3b82f6"
                  : state.isFocused
                  ? "#dbeafe"
                  : "white",
                color: state.isSelected ? "white" : "#111827",
              }),
            }}
          />
        </div>
      </div>

      {validationError && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <div className="text-sm text-red-600">{validationError}</div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 pt-6">
        <button
          type="submit"
          disabled={loading}
          className="flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              กำลังค้นหา...
            </>
          ) : (
            "ค้นหา"
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={loading}
          className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          รีเซ็ต
        </button>
      </div>
    </form>
  );
}
