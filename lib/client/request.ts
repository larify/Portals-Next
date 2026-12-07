import type { BaseResponse } from '@/lib/api';
import { notifyUnauthorized } from './unauthorized';

export async function request<T>(url: string, input: unknown, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal,
  });

  return readResponse<T>(response);
}

export async function readResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error();
  }

  const result: BaseResponse<T> = await response.json();

  notifyUnauthorized(result.code);

  if (result.code !== 0 || result.data === null) {
    throw new Error(result.message);
  }

  return result.data;
}
