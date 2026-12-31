import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
export const listProjects = createServerFn({ method: 'GET' }).inputValidator((value) => z.object({ kind: z.string().optional(), q: z.string().max(100).optional(), label: z.string().optional(), owner: z.string().optional() }).parse(value)).handler(async ({ data }) => {
  const { reader } = await import('./community.server');
  const client = await reader();
  let query = client.from('projects').select('*').eq('kind', data.kind ?? 'project').order('created_at', { ascending: false }).order('id').limit(60);
  if (data.q) query = query.ilike('title', `%${data.q.replace(/[%_]/g, '')}%`);
  if (data.label && ['General','Teen','Horror'].includes(data.label)) query = query.eq('label', data.label);
  if (data.owner) {
    if (!z.string().uuid().safeParse(data.owner).success) return [];
    query = query.eq('owner_id', data.owner);
  }
  const { data: rows, error } = await query;
  if (error) throw new Error('Could not load community projects.');
  return rows;
});
export const getProject = createServerFn({ method: 'GET' }).inputValidator((value) => z.object({ id: z.string() }).parse(value)).handler(async ({ data }) => {
  if (!z.string().uuid().safeParse(data.id).success) return null;
  const { reader } = await import('./community.server');
  const client = await reader();
  const { data: project, error } = await client.from('projects').select('*').eq('id', data.id).maybeSingle();
  if (error) throw new Error('Could not open this project.');
  return project;
});
