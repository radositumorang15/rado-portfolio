'use client';

import React from 'react';
import {
  FileText,
  ExternalLink,
  Github,
  CheckCircle2,
  Smartphone,
  Video,
} from 'lucide-react';
import { Project } from '../../data/types';
import { ProjectReadmeViewer } from './ProjectReadmeViewer';
import { useWindowsStore } from '../../store/windows';

interface ProjectInspectorReadmeProps {
  project: Project;
  lang: 'en' | 'id';
  onLaunchLink: (url: string, title: string) => void;
}

export const ProjectInspectorReadme: React.FC<ProjectInspectorReadmeProps> = ({
  project,
  lang,
  onLaunchLink,
}) => {
  const openWindow = useWindowsStore((s) => s.openWindow);
  const readmeText = project.readme
    ? project.readme[lang] || project.readme.en
    : project.description[lang];

  return (
    <div className="flex flex-col gap-3 animate-in fade-in duration-200">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--win-divider-stroke)] pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <FileText size={16} style={{ color: 'var(--win-accent-default)' }} className="shrink-0" />
          <h3 className="text-sm font-semibold text-[var(--win-text-primary)] m-0 truncate">
            {project.title}
          </h3>
        </div>
        <span
          className="px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-semibold uppercase shrink-0"
          style={{
            backgroundColor: 'var(--win-accent-soft)',
            color: 'var(--win-accent-text-primary)',
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {project.links.source && (
          <button
            onClick={() => onLaunchLink(project.links.source!, 'GitHub Repository')}
            className="win-control flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium cursor-pointer"
          >
            <Github size={12} />
            <span>GitHub</span>
          </button>
        )}
        {project.links.live && (
          <button
            onClick={() => onLaunchLink(project.links.live!, project.title)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[11px] font-semibold transition-opacity hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: 'var(--win-accent-default)',
              color: 'var(--win-text-on-accent)',
            }}
          >
            <ExternalLink size={12} />
            <span>Live demo</span>
          </button>
        )}
        {project.links.video && (
          <button
            onClick={() => onLaunchLink(project.links.video!, 'Demo Video')}
            className="win-control flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium cursor-pointer"
          >
            <Video size={12} />
            <span>Demo video</span>
          </button>
        )}
        {project.category === 'mobile' && (
          <button
            onClick={() => openWindow('androidstudio', project.slug)}
            className="win-control flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium cursor-pointer"
            title="Open in Android Studio"
          >
            <Smartphone size={12} />
            <span>Android Studio</span>
          </button>
        )}
      </div>

      {/* Key Features Checklist */}
      {project.features && project.features.length > 0 && (
        <div className="win-card p-3 flex flex-col gap-1.5 mt-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--win-text-tertiary)] block">
            Key capabilities
          </span>
          {project.features.map((feat, idx) => (
            <div
              key={idx}
              className="flex items-start gap-1.5 text-[11px] text-[var(--win-text-primary)] leading-tight"
            >
              <CheckCircle2
                size={13}
                style={{ color: 'var(--win-accent-default)' }}
                className="shrink-0 mt-0.5"
              />
              <span>{feat[lang] || feat.en}</span>
            </div>
          ))}
        </div>
      )}

      {/* Markdown README Body */}
      <div className="mt-1 p-3 rounded-[8px] bg-[var(--win-card-bg-secondary)] border border-[var(--win-card-stroke-default)] max-h-[280px] overflow-y-auto">
        <ProjectReadmeViewer content={readmeText} />
      </div>

      {/* Tech Stack Pills */}
      <div className="mt-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--win-text-tertiary)] block mb-1">
          Tech stack
        </span>
        <div className="flex flex-wrap gap-1">
          {project.stack.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] px-2 py-0.5 rounded-[4px] bg-[var(--win-control-fill-rest)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
