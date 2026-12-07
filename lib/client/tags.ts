import type { Pagination } from '@/lib/types/pagination';
import type { TagDetail, TagListParams, TagOption, TagUpdateInput } from '@/lib/types/tag';
import { request } from './request';

export async function listTagOptions(group: string, signal: AbortSignal): Promise<TagOption[]> {
  const options: TagOption[] = [];
  let page = 1;

  while (true) {
    const result = await request<Pagination<TagOption>>('/api/tags/list', { group, page, size: 100 }, signal);

    options.push(...result.data);

    if (options.length >= result.total || result.data.length === 0) {
      return [...new Map(options.map((option) => [option.id, option])).values()];
    }

    page += 1;
  }
}

export function listTags(params: TagListParams, signal: AbortSignal): Promise<Pagination<TagDetail>> {
  return request('/api/tags/list', params, signal);
}

export function getTag(id: string, signal: AbortSignal): Promise<TagDetail> {
  return request('/api/tags/detail', { id }, signal);
}

export function updateTag(input: TagUpdateInput): Promise<TagDetail | TagDetail[]> {
  return request('/api/tags/update', input);
}

export function removeTag(id: string): Promise<{ id: string }> {
  return request('/api/tags/remove', { id });
}
