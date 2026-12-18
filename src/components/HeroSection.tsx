import { useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#E4E4E7]"
    >
      <div className="portfolio-container">
        {/* Split-Screen CSS Grid Hero */}
        <div className="hero-split-grid">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-sm font-medium text-[#52525B] mb-5">
                {PROFILE.role} <span aria-hidden="true" className="mx-1.5">·</span> {PROFILE.location}
              </p>

              <h1
                id="hero-heading"
                className="font-display font-bold tracking-tight text-[#111113] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Designing clean, responsive interfaces with HTML5 and CSS3.
              </h1>

              <p className="text-base md:text-lg text-[#52525B] leading-relaxed max-w-[58ch] mb-8">
                I build structured, accessible websites powered by semantic HTML5 landmarks,
                CSS3 Flexbox alignment, and multi-column CSS Grid systems—crafted in VS Code
                and verified across desktop and mobile viewports in Google Chrome.
              </p>
            </div>

            <div className="flex-action-row pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-semibold text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg hover:bg-[#F4F4F5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                About Me
              </a>
            </div>
          </div>

          {/* Right Column: Matching-Height Studio Visual */}
          <figure className="relative w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]">
            {!imageError ? (
              <img
                src={PROFILE.heroImage}
                alt="Minimalist front-end developer workstation with code editor, mechanical keyboard, and layout wireframe notebook"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7]">
                <Code2 className="w-10 h-10 text-[#2563EB] mb-3" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-[#111113]">
                  Studio Workstation
                </p>
                <p className="text-sm text-[#52525B] mt-1">
                  HTML5 · CSS3 Flexbox &amp; Grid · VS Code
                </p>
              </div>
            )}
          </figure>
        </div>

        {/* Full-Width 4-Column Metrics Row Below Hero Split */}
        <div className="mt-12 pt-10 border-t border-[#E4E4E7]">
          <dl className="hero-metrics-grid">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <dt className="text-sm font-medium text-[#52525B]">{metric.label}</dt>
                <dd className="font-display font-bold text-2xl md:text-3xl text-[#111113] font-mono-tabular tracking-tight">
                  {metric.value}
                </dd>
                <dd className="text-xs text-[#71717A]">{metric.context}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-14 pt-5 border-t border-[#E4E4E7] overflow-hidden select-none"
      >
        <div className="marquee-track text-xs font-medium tracking-wide text-[#71717A]">
          <span className="px-6">
            HTML5 Semantic Architecture · CSS3 Flexbox &amp; Grid · Responsive Mobile &amp; Desktop Layouts · Visual Studio Code · Google Chrome DevTools · Accessibility First
          </span>
          <span className="px-6">
            HTML5 Semantic Architecture · CSS3 Flexbox &amp; Grid · Responsive Mobile &amp; Desktop Layouts · Visual Studio Code · Google Chrome DevTools · Accessibility First
          </span>
        </div>
      </div>
    </section>
  );
}
