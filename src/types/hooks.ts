import { ApiError } from './api';

export interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}

export interface UseApiReturn<T> extends UseApiState<T> {
  execute: (...args: any[]) => Promise<T | null>;
  reset: () => void;
  setData: (data: T) => void;
}

export interface UseFormSubmitReturn<T> {
  submit: (data: any) => Promise<T | null>;
  loading: boolean;
  error: ApiError | null;
  resetError: () => void;
} 