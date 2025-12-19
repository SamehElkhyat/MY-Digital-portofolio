import { ArrowUpRight } from 'lucide-react';

interface ExperienceCardProps {
  dateRange: string;
  title: string;
  company: string;
  companyUrl?: string;
  description: string;
  skills: string[];
  highlights?: string[];
}

const ExperienceCard = ({
  dateRange,
  title,
  company,
  companyUrl,
  description,
  skills,
  highlights,
}: ExperienceCardProps) => {
  return (
    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-secondary/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
      
      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
        {dateRange}
      </header>
      
      <div className="z-10 sm:col-span-6">
        <h3 className="font-medium leading-snug text-foreground">
          <div>
            {companyUrl ? (
              <a
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link inline-flex items-baseline font-medium leading-tight text-foreground hover:text-primary focus-visible:text-primary group/link"
              >
                <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                <span>
                  {title} ·{' '}
                  <span className="inline-block">
                    {company}
                    <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </span>
              </a>
            ) : (
              <span>
                {title} · <span className="inline-block">{company}</span>
              </span>
            )}
          </div>
        </h3>
        
        <p className="mt-2 text-sm leading-normal text-muted-foreground">
          {description}
        </p>
        
        {highlights && highlights.length > 0 && (
          <ul className="mt-2 text-sm leading-normal text-muted-foreground">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex gap-2">
                <span className="text-primary">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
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

export default ExperienceCard;
