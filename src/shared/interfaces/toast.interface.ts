export type ToastVariant = "success" | "error";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToastInput {
  variant: ToastVariant;
  title: string;
  message: string;
}

export interface ToastMessage extends ToastInput {
  id: number;
}
