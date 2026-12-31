import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Box, Code2, Play, Sparkles } from 'lucide-react';
import type { Project } from '@/lib/community';
import fox from '@/assets/fox-cover.asset.json';
export function ProjectArtwork({ cover, title, priority = false }: { cover: string; title: string; priority?: boolean }) {
  if (cover === 'fox') return <img src={fox.url} alt={title + ' floating island game artwork'} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}/>;
  return <div className={`artwork art-${cover}`}><div className="art-stars"/><div className="art-orb"/><div className="art-mountains"/><div className="art-floor"/><div className="art-title">{title}</div><span className="art-subtitle">A WORLD OF POSSIBILITIES</span></div>;
}
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
 return <Link to="/projects/$id" params={{ id: project.id }} className="project-card"><div className="project-cover"><ProjectArtwork cover={project.cover} title={project.title} priority={priority}/><span className="file-badge">{project.file_format === 'JS' ? <Code2 size={12}/> : <Box size={12}/>} {project.file_format}</span><span className="cover-play"><Play size={22} fill="currentColor"/></span></div><div className="card-content"><div className="card-title-row"><h3>{project.title}</h3><ArrowUpRight size={16}/></div><p className="creator-line"><span className={`avatar-dot avatar-${project.cover}`}><Sparkles size={11}/></span>{project.owner_id ? `Creator ${project.owner_id.slice(0, 6)}` : 'PotentiaMod showcase'}<span className={`rating rating-${project.label.toLowerCase()}`}>{project.label}</span></p><div className="card-meta"><span>{project.file_path ? 'Community creation' : 'Showcase concept'}</span><span>{project.kind === 'project' ? 'Scratch project' : project.kind === 'extension' ? 'TurboWarp extension' : 'JavaScript mod'}</span></div></div></Link>;
}
