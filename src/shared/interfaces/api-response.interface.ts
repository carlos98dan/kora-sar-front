export interface ApiResponse<T> {
  status: "success" | "error";
  message: string;
  data: T | null;
  meta: ApiMeta | null;
  errors: ApiError[] | null;
}

export interface ApiMeta {
  pagination?: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
  };
}

export interface ApiError {
  field: string | null;
  message: string;
}
