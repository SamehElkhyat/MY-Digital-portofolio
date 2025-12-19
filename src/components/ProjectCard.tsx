import { ArrowUpRight, Github, ExternalLink, Star } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  projectUrl?: string;
  githubUrl?: string;
  skills: string[];
  featured?: boolean;
  stats?: string;
}

const ProjectCard = ({
  title,
  description,
  image,
  projectUrl,
  githubUrl,
  skills,
  featured,
  stats,
}: ProjectCardProps) => {
  const linkUrl = projectUrl || githubUrl || '#';

  return (
    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-secondary/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
      
      {image && (
        <div className="z-10 sm:order-2 sm:col-span-2">
          <img
            src={image}
            alt={`${title} preview`}
            className="aspect-video w-full rounded border-2 border-border/50 object-cover transition group-hover:border-border/80"
            loading="lazy"
          />
        </div>
      )}
      
      <div className={`z-10 ${image ? 'sm:order-1 sm:col-span-6' : 'sm:col-span-8'}`}>
        <h3 className="font-medium leading-snug text-foreground">
          <div>
            <a
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link inline-flex items-baseline font-medium leading-tight text-foreground hover:text-primary focus-visible:text-primary group/link"
            >
              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
              <span>
                {title}
                <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none" />
              </span>
            </a>
          </div>
        </h3>
        
        <p className="mt-2 text-sm leading-normal text-muted-foreground">
          {description}
        </p>
        
        {stats && (
          <div className="mt-2 flex items-center gap-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Star className="h-4 w-4" />
                <span>{stats}</span>
              </a>
            )}
          </div>
        )}
        
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {skills.map((skill) => (
            <li key={skill}>
              <span className="skill-badge">{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectCard;
