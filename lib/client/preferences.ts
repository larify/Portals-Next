import type { Preferences } from '@/lib/types/preferences';
import { readResponse } from './request';

async function request(
  action: 'detail' | 'update',
  input: Partial<Preferences>,
  signal?: AbortSignal,
): Promise<Preferences> {
  const response = await fetch(`/api/preferences/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    cache: 'no-store',
    signal,
  });

  return readResponse(response);
}

export function getPreferences(signal?: AbortSignal): Promise<Preferences> {
  return request('detail', {}, signal);
}

export function updatePreferences(input: Partial<Preferences>): Promise<Preferences> {
  return request('update', input);
}
