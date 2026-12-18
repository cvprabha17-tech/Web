import { useEffect, useState } from 'react';
import { X, ExternalLink, Monitor, Smartphone, Code2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import ProjectBlueprintVisual from './ProjectBlueprintVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'overview' | 'css'>('overview');
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'mobile'>('desktop');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setViewMode('overview');
    setDevicePreview('desktop');
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111113]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E4E4E7]">
          <div className="text-xs text-[#52525B] font-mono-tabular">
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-[#52525B] hover:text-[#111113] hover:bg-[#F4F4F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Title & Stack */}
          <div>
            <h3
              id="modal-project-title"
              className="font-display font-bold text-2xl sm:text-3xl text-[#111113] tracking-tight mb-2"
            >
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B]">
              {project.stack.map((tech, idx) => (
                <span key={tech}>
                  {tech}
                  {idx < project.stack.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          {/* Interactive View Switcher: Overview Media vs. CSS Architecture */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Project inspection mode"
              className="inline-flex items-center gap-1 p-1 bg-[#F4F4F5] rounded-lg border border-[#E4E4E7]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'overview'}
                onClick={() => setViewMode('overview')}
                className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'overview'
                    ? 'bg-[#FFFFFF] text-[#111113] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111113]'
                }`}
              >
                Visual Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'css'}
                onClick={() => setViewMode('css')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'css'
                    ? 'bg-[#FFFFFF] text-[#111113] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111113]'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CSS3 Layout Snippet</span>
              </button>
            </div>

            {viewMode === 'overview' && (
              <div
                aria-label="Viewport frame toggle"
                className="inline-flex items-center gap-1 p-1 bg-[#F4F4F5] rounded-lg border border-[#E4E4E7]"
              >
                <button
                  type="button"
                  onClick={() => setDevicePreview('desktop')}
                  className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    devicePreview === 'desktop'
                      ? 'bg-[#FFFFFF] text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevicePreview('mobile')}
                  className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    devicePreview === 'mobile'
                      ? 'bg-[#FFFFFF] text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
            )}
          </div>

          {/* Media / CSS Code Container */}
          {viewMode === 'overview' ? (
            <div className="flex justify-center bg-[#F4F4F5] rounded-2xl border border-[#E4E4E7] p-4 sm:p-6">
              <div
                className={`overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] transition-all duration-200 ${
                  devicePreview === 'mobile'
                    ? 'w-full max-w-[340px] aspect-[3/4]'
                    : 'w-full aspect-[16/10]'
                }`}
              >
                {project.image && !imgError ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : project.blueprintVariant ? (
                  <ProjectBlueprintVisual variant={project.blueprintVariant} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[#F4F4F5]">
                    <p className="font-display font-semibold text-[#111113]">
                      {project.title}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <pre className="p-5 sm:p-6 rounded-2xl bg-[#111113] text-[#FAFAFA] text-xs sm:text-sm font-mono-tabular overflow-x-auto leading-relaxed">
              <code>{project.cssSnippet}</code>
            </pre>
          )}

          {/* Narrative Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#E4E4E7]">
            <div>
              <h4 className="font-display font-semibold text-sm text-[#111113] mb-2">
                Project Overview
              </h4>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.summary}</p>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-[#111113] mb-2">
                CSS3 Flexbox &amp; Grid Approach
              </h4>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {project.layoutHighlight}
              </p>
            </div>
          </div>

          {/* Metrics & Repository Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E4E4E7]">
            <p className="text-xs font-mono-tabular text-[#52525B]">{project.metrics}</p>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
