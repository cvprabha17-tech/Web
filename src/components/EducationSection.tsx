import { EDUCATION_HISTORY } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 md:py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]"
    >
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#2563EB] mb-3">Education</p>
            <h2
              id="education-heading"
              className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#111113] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Academic foundations and web standards training.
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md">
            Formal computer science coursework paired with specialized study in semantic
            HTML5, CSS3 layout systems, and accessible interface design.
          </p>
        </div>

        {/* Hairline-Divided CSS Grid Timeline */}
        <div className="border-t border-[#E4E4E7] divide-y divide-[#E4E4E7]">
          {EDUCATION_HISTORY.map((item) => (
            <article
              key={item.id}
              className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start"
            >
              {/* Left Track: Timeframe & Location */}
              <div className="lg:col-span-4 flex flex-col gap-1">
                <time className="font-mono-tabular text-sm font-semibold text-[#111113]">
                  {item.period}
                </time>
                <p className="text-sm text-[#52525B]">
                  {item.institution} <span aria-hidden="true">·</span> {item.location}
                </p>
              </div>

              {/* Right Track: Degree, Honors & Coursework */}
              <div className="lg:col-span-8 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-xl text-[#111113]">
                    {item.degree}
                  </h3>
                  <span className="text-xs font-medium text-[#2563EB] font-mono-tabular shrink-0">
                    {item.honors}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-[65ch]">
                  {item.summary}
                </p>

                {/* Unboxed metadata row (zero pills) */}
                <p className="text-xs text-[#71717A] pt-1">
                  <span className="font-medium text-[#52525B] mr-2">Key Coursework:</span>
                  {item.coursework.map((course, idx) => (
                    <span key={course}>
                      {course}
                      {idx < item.coursework.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">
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
