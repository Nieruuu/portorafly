import type { Project } from '../content/projects';

export function ProjectSiteLink({ project }: { project: Project }) {
  if (!project.live) return null;
  const label = project.liveLabel ?? 'Kunjungi situs';

  return (
    <a className="button project-site-link" href={project.live} target="_blank" rel="noopener noreferrer"
      aria-label={`${label} ${project.title} (tab baru)`}>
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}
