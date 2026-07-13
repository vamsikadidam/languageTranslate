import axios, { AxiosError } from 'axios';
import type { ApiErrorResponse, TranslationRequest, TranslationResponse } from '../types/translation';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 35000,
});

export async function translateText(request: TranslationRequest): Promise<TranslationResponse> {
  const response = await api.post<TranslationResponse>('/translate', request);
  return response.data;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    if (axiosError.response?.data?.message) {
      return axiosError.response.data.message;
    }
    if (axiosError.code === 'ECONNABORTED') {
      return 'Request timed out. Please try again.';
    }
    if (!axiosError.response) {
      return 'Unable to reach the translation server. Is the backend running?';
    }
    return `Server error (${axiosError.response.status})`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}

export async function checkHealth(): Promise<boolean> {
  try {
    const response = await api.get<{ status: string }>('/health');
    return response.data.status === 'UP';
  } catch {
    return false;
  }
}
