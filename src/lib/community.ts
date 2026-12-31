import { queryOptions } from '@tanstack/react-query';
import { listProjects, getProject } from './community.functions';
import type { Database } from '@/integrations/supabase/types';
export type Project = Database['public']['Tables']['projects']['Row'];
export function projectsQuery(kind = 'project', q = '', label = '', owner = '', viewer = '') {
  return queryOptions({ queryKey: ['projects', kind, q, label, owner, viewer], queryFn: () => listProjects({ data: { kind, q, label, owner } }) });
}
export function projectQuery(id: string, viewer = '') {
  return queryOptions({ queryKey: ['project', id, viewer], queryFn: () => getProject({ data: { id } }) });
}
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} · PotentiaMod` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} · PotentiaMod` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
