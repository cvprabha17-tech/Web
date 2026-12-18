import { useState } from 'react';
import { User } from 'lucide-react';
import { ABOUT_PRINCIPLES, PROFILE, WORKFLOW_TOOLS } from '../data/portfolioData';

export default function AboutSection() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E4E4E7]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Portrait & Quick Facts */}
          <div className="lg:col-span-5">
            <figure className="rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                {!portraitError ? (
                  <img
                    src={PROFILE.aboutPortrait}
                    alt={`Editorial studio portrait of ${PROFILE.name}, ${PROFILE.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7]">
                    <User className="w-12 h-12 text-[#52525B] mb-3" aria-hidden="true" />
                    <p className="font-display font-semibold text-[#111113]">
                      {PROFILE.name}
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E4E4E7] text-xs text-[#52525B] flex items-center justify-between gap-4">
                <span className="font-medium text-[#111113]">{PROFILE.name}</span>
                <span>{PROFILE.location}</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Narrative, Principles & Tooling */}
          <div className="lg:col-span-7 flex flex-col">
            <p className="text-sm font-medium text-[#2563EB] mb-3">About Me</p>

            <h2
              id="about-heading"
              className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#111113] tracking-tight leading-[1.15] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Bridging visual clarity and dependable front-end engineering.
            </h2>

            <div className="space-y-4 text-base text-[#52525B] leading-relaxed mb-10">
              <p>
                I am a computer science graduate and front-end developer focused on crafting
                web interfaces that feel effortless on every screen size. Rather than relying
                on heavy frameworks for basic layout structure, I build from the ground up
                using semantic HTML5 and modern CSS3.
              </p>
              <p>
                From single-row Flexbox navigation menus to multi-track CSS Grid portfolios,
                my workflow centers on readable markup, crisp typographic hierarchy, and
                real-device testing inside Google Chrome DevTools.
              </p>
            </div>

            {/* 3 Numbered Editorial Principles (hairline dividers, no thick left borders) */}
            <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7] mb-10">
              {ABOUT_PRINCIPLES.map((item) => (
                <article
                  key={item.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <h3 className="sm:col-span-5 font-display font-semibold text-base text-[#111113]">
                    <span className="font-mono-tabular text-[#2563EB] mr-2">
                      {item.index}
                    </span>
                    {item.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm text-[#52525B] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Core Tools & Environment */}
            <div>
              <h3 className="text-sm font-semibold text-[#111113] mb-4">
                Primary Development Environment
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WORKFLOW_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="p-4 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA]"
                  >
                    <dt className="font-display font-semibold text-sm text-[#111113]">
                      {tool.name}
                    </dt>
                    <dd className="text-xs text-[#52525B] mt-1">{tool.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
