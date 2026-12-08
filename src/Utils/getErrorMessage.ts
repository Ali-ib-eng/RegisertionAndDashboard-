import { isAxiosError } from 'axios';

interface ApiError {
  message?: string;
  errors?: Record<string, string[]>;
}
export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    if (!error.response) return 'Network error, please try again';

    const data = error.response.data;
    const firstFieldError = data?.errors && Object.values(data.errors)[0]?.[0];

    return firstFieldError || data?.message || 'Something went wrong';
  }
  return 'Something went wrong';
}