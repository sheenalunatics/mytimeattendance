// TypeScript types for the application

export interface AuthLogFilter {
  startDate?: string;
  endDate?: string;
  userId?: string;
  department?: string;
}

export interface AuthLogRecord {
  IndexKey: number;
  UserID: string | null;
  Name: string | null;
  TerminalID: string | null;
  TransactionTime: Date | string;
  AuthResult: string | null;
  AuthType: string | null;
  Department: string | null;
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface SearchFormData {
  startDate: string;
  endDate: string;
  userId: string;
  department: string;
}

export interface SearchFilters {
  users: FilterOption[];
  departments: FilterOption[];
}

export interface ApiResponse<T> {
  data: T;
  count?: number;
  message?: string;
  error?: string;
  details?: string;
}
