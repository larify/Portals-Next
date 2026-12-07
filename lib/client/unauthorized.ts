import { ERROR_CODE } from '@/lib/api/codes';

export const UNAUTHORIZED_EVENT = 'portals:unauthorized';

export function notifyUnauthorized(code: unknown): void {
  if ((code === ERROR_CODE.common.UNAUTHORIZED || code === 'UNAUTHORIZED') && typeof window !== 'undefined') {
    window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
  }
}
