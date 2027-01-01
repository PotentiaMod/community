import { createFileRoute } from '@tanstack/react-router';
import { projectsQuery, pageHead } from '@/lib/community';
import { LibraryPage } from '@/components/library-page';
export const Route = createFileRoute('/mods')({ loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery('mod')), head: () => pageHead('PotentiaMod mods','Create and share PotentiaMod mods with the PotentiaMod community.'), component: () => <LibraryPage kind="mod"/> });
