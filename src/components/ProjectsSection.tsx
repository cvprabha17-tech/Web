import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import ProjectBlueprintVisual from './ProjectBlueprintVisual';
import ProjectModal from './ProjectModal';

const PROJECT_FILTERS: ProjectCategory[] = ['All', 'CSS Grid', 'Flexbox', 'Responsive UI'];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const getBentoColSpan = (index: number) => {
    if (selectedCategory !== 'All') {
      return 'lg:col-span-6';
    }
    if (index === 0) return 'lg:col-span-7';
    if (index === 1) return 'lg:col-span-5';
    return 'lg:col-span-6';
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 md:py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]"
    >
      <div className="portfolio-container">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#2563EB] mb-3">Projects</p>
            <h2
              id="projects-heading"
              className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#111113] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Selected responsive web builds and layout studies.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by layout technique"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] rounded-lg border border-[#E4E4E7] self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Responsive Bento Grid */}
        <div className="projects-bento-grid">
          {filteredProjects.map((project, index) => {
            const hasBrokenImage = brokenImages[project.id];
            return (
              <article
                key={project.id}
                className={`group flex flex-col rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${getBentoColSpan(
                  index
                )}`}
              >
                {/* Project Media Frame */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative w-full aspect-[4/3] overflow-hidden bg-[#F4F4F5] border-b border-[#E4E4E7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {project.image && !hasBrokenImage ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : project.blueprintVariant ? (
                    <ProjectBlueprintVisual variant={project.blueprintVariant} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7]">
                      <span className="font-display font-semibold text-lg text-[#111113]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </button>

                {/* Project Body */}
                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    {/* Unboxed quiet metadata line */}
                    <p className="text-xs text-[#71717A] mb-2">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{project.stack.join(' · ')}</span>
                    </p>

                    <h3 className="font-display font-bold text-xl text-[#111113] mb-2">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#52525B] leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-4">
                    <span className="text-xs font-mono-tabular text-[#52525B] truncate">
                      {project.metrics.split(' · ')[0]}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] rounded-md hover:bg-[#2563EB]/8 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>Inspect Layout</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
