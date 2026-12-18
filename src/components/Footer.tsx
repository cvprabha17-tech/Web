import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="py-10 bg-[#FAFAFA]">
      <div className="portfolio-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="text-xs text-[#52525B]">
          <p className="font-medium text-[#111113]">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>
          <p className="mt-1">
            Crafted with semantic HTML5 and responsive CSS3 Flexbox &amp; Grid.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#52525B] hover:text-[#111113] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg hover:bg-[#F4F4F5] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
