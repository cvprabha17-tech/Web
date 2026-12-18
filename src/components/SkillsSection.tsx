import { useState } from 'react';
import { TECHNICAL_SKILLS, type SkillCategory } from '../data/portfolioData';

const SKILL_FILTERS: SkillCategory[] = [
  'All',
  'HTML5 & CSS3',
  'Layout & UI',
  'Workflow & Tools',
];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E4E4E7]"
    >
      <div className="portfolio-container">
        {/* Section Header + Segmented Filter Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#2563EB] mb-3">Technical Skills</p>
            <h2
              id="skills-heading"
              className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#111113] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Core capabilities in markup, layout, and tooling.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] rounded-lg border border-[#E4E4E7] self-start lg:self-auto"
          >
            {SKILL_FILTERS.map((category) => {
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

        {/* Responsive CSS Grid of Technical Skills */}
        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between p-6 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA]"
            >
              <div>
                {/* Unboxed metadata kicker */}
                <div className="flex items-center justify-between gap-3 text-xs text-[#71717A] mb-3">
                  <span>{skill.category}</span>
                  <span className="font-mono-tabular font-medium text-[#111113]">
                    {skill.proficiencyLabel} · {skill.levelPercent}%
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#111113] mb-2.5">
                  {skill.name}
                </h3>

                <p className="text-sm text-[#52525B] leading-relaxed mb-5">
                  {skill.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E4E7]">
                {/* Clean visual progress track */}
                <div
                  className="w-full h-1.5 bg-[#E4E4E7] rounded-full overflow-hidden mb-3.5"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#2563EB] rounded-full transition-transform duration-300 origin-left"
                    style={{ width: `${skill.levelPercent}%` }}
                  />
                </div>

                {/* Unboxed technique list */}
                <p className="text-xs text-[#52525B]">
                  {skill.techniques.map((tech, idx) => (
                    <span key={tech}>
                      {tech}
                      {idx < skill.techniques.length - 1 && (
                        <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
