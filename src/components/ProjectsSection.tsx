import { ArrowUpRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects } from '@/data/portfolio';

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Selected projects"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          Projects
        </h2>
      </div>
      
      <div>
        <ol className="group/list space-y-12">
          {projects.map((project, index) => (
            <li key={index}>
              <ProjectCard {...project} />
            </li>
          ))}
        </ol>
        
        <div className="mt-12">
          <a
            href="#"
            className="arrow-link inline-flex items-center font-semibold leading-tight text-foreground group"
          >
            <span>
              <span className="border-b border-transparent pb-px transition group-hover:border-primary">
                View Full Project Archive
              </span>
              <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
