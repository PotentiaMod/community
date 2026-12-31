import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { projectsQuery, pageHead } from '@/lib/community';
import { ProjectCard } from '@/components/project-card';
import { useAccount } from '@/components/community-shell';
export const Route = createFileRoute('/creators/$id')({ loader: ({ context,params }) => context.queryClient.ensureQueryData(projectsQuery('project','','',params.id)), head: () => pageHead('Creator projects','Explore a creator’s shared Scratch projects on PotentiaMod.'), component: CreatorProjects });
function CreatorProjects() { const { id } = Route.useParams();const { user } = useAccount();const { data } = useSuspenseQuery(projectsQuery('project','','',id,user?.id));return <div className="inner-page"><Link to="/" className="text-link">Back to explore</Link><h1>Creator’s projects</h1><p className="page-intro">Shared by account {id.slice(0,6)}. No public profile information is stored.</p><div className="project-grid mt-8">{data.map(p => <ProjectCard key={p.id} project={p}/>)}</div>{!data.length && <div className="empty-state mt-8"><h3>No shared projects yet</h3><p>This creator hasn’t shared any Scratch projects.</p></div>}</div>; }
