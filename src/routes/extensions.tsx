import { createFileRoute } from '@tanstack/react-router';
import { projectsQuery, pageHead } from '@/lib/community';
import { LibraryPage } from '@/components/library-page';
export const Route = createFileRoute('/extensions')({ loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery('extension')), head: () => pageHead('TurboWarp extensions','Create, upload and discover custom TurboWarp extensions.'), component: () => <LibraryPage kind="extension"/> });
