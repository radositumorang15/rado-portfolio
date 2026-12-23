'use client';

import React from 'react';
import {
  Folder as FolderIcon,
  Code,
  ExternalLink,
  Download,
  Github,
  ArrowLeft,
} from 'lucide-react';
import { Project } from '../../data/types';
import { ProjectInspectorReadme } from './ProjectInspectorReadme';

export interface VirtualFile {
  name: string;
  kind: 'md' | 'dir' | 'json' | 'url' | 'apk';
}

interface ProjectInspectorProps {
  project: Project;
  activeFile: VirtualFile;
  activeFileIndex: number;
  totalFiles: number;
  lang: 'en' | 'id';
  onBack: () => void;
  onLaunchLink: (url: string, title: string) => void;
}

export const ProjectInspector: React.FC<ProjectInspectorProps> = ({
  project,
  activeFile,
  activeFileIndex,
  totalFiles,
  lang,
  onBack,
  onLaunchLink,
}) => {
  return (
    <aside className="border-t md:border-t-0 md:border-l border-[var(--win-card-stroke-default)] p-4 sm:p-5 overflow-y-auto bg-[var(--win-layer-bg)] text-[var(--win-text-primary)] flex flex-col justify-between h-full select-text">
      <div className="flex flex-col gap-4">
        {activeFile.kind === 'md' && (
          <ProjectInspectorReadme project={project} lang={lang} onLaunchLink={onLaunchLink} />
        )}

        {activeFile.kind === 'dir' && (
          <div className="flex flex-col gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 border-b border-[var(--win-divider-stroke)] pb-2">
              <FolderIcon size={16} className="text-amber-500" />
              <h3 className="text-sm font-semibold text-[var(--win-text-primary)] m-0">screenshots/</h3>
              <span className="text-xs text-[var(--win-text-tertiary)] ml-auto">{project.images.length} images</span>
            </div>
            <div className="flex flex-col gap-2.5 max-h-[420px] overflow-y-auto pr-1">
              {project.images.map((img, i) => (
                <div
                  key={i}
                  className="rounded-[8px] overflow-hidden border border-[var(--win-card-stroke-default)] bg-[var(--win-card-bg-secondary)] group relative cursor-pointer"
                  onClick={() => window.open(img, '_blank')}
                  title="Click to view full image"
                >
                  <img
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="w-full h-32 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-1 right-2 text-[10px] bg-black/75 px-1.5 py-0.5 rounded text-white">
                    #{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeFile.kind === 'json' && (
          <div className="flex flex-col gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 border-b border-[var(--win-divider-stroke)] pb-2">
              <Code size={16} className="text-emerald-500" />
              <h3 className="text-sm font-semibold text-[var(--win-text-primary)] m-0">stack.json</h3>
            </div>
            <pre className="p-3 rounded-[8px] bg-[var(--win-card-bg-secondary)] border border-[var(--win-card-stroke-default)] font-mono text-[11px] leading-relaxed text-[var(--win-text-primary)] overflow-x-auto m-0">
              {JSON.stringify(
                {
                  project: project.title.split('—')[0].trim(),
                  slug: project.slug,
                  category: project.category,
                  role: project.role ? project.role[lang] || project.role.en : undefined,
                  stack: project.stack,
                  repository: project.links.source || null,
                  featuresCount: project.features?.length || 0,
                },
                null,
                2
              )}
            </pre>
          </div>
        )}

        {(activeFile.kind === 'url' || activeFile.kind === 'apk') && (
          <div className="flex flex-col gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 border-b border-[var(--win-divider-stroke)] pb-2">
              {activeFile.kind === 'url' ? (
                <ExternalLink size={16} style={{ color: 'var(--win-accent-default)' }} />
              ) : (
                <Download size={16} className="text-emerald-500" />
              )}
              <h3 className="text-sm font-semibold text-[var(--win-text-primary)] m-0">{activeFile.name}</h3>
            </div>
            <p className="text-xs text-[var(--win-text-secondary)] leading-relaxed m-0">
              {activeFile.kind === 'url'
                ? 'Open the deployed web application directly in a new browser tab.'
                : 'Explore the source code or preview the application in Android Studio.'}
            </p>
            <div className="flex flex-col gap-2 pt-2">
              {project.links.live && (
                <button
                  onClick={() => onLaunchLink(project.links.live!, project.title)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-[4px] font-semibold text-xs transition-opacity hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--win-accent-default)',
                    color: 'var(--win-text-on-accent)',
                  }}
                >
                  <ExternalLink size={14} />
                  <span>Launch live demo</span>
                </button>
              )}
              {project.links.source && (
                <button
                  onClick={() => onLaunchLink(project.links.source!, 'GitHub Source')}
                  className="win-control flex items-center justify-center gap-2 px-4 py-2 font-semibold text-xs cursor-pointer"
                >
                  <Github size={14} />
                  <span>View GitHub repository</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-[var(--win-divider-stroke)] flex items-center justify-between mt-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs text-[var(--win-text-secondary)] hover:text-[var(--win-text-primary)] transition-colors cursor-pointer"
        >
          <ArrowLeft size={13} />
          <span>Back to all folders</span>
        </button>
        <span className="text-[10px] text-[var(--win-text-tertiary)] font-mono">
          {activeFileIndex + 1} of {totalFiles} files
        </span>
      </div>
    </aside>
  );
};
