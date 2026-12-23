'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Home, FolderKanban, Globe, Smartphone, Monitor, Plus } from 'lucide-react';
import { Project } from '../../data/types';
import { playWindowsSound } from '../../lib/audio';
import { notch } from '../../os/notch';
import { ProjectsToolbar } from './ProjectsToolbar';
import { ProjectsGrid } from './ProjectsGrid';
import { ProjectStage3D } from './ProjectStage3D';
import { ProjectInspector, VirtualFile } from './ProjectInspector';
import './folder3d.css';

interface ProjectsViewProps {
  projects: Project[];
  filterCategory?: 'all' | 'web' | 'mobile';
  lang?: 'en' | 'id';
  onFilterChange?: (cat: 'all' | 'web' | 'mobile') => void;
  onOpenProject?: (project: Project) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  filterCategory = 'all',
  lang = 'en',
  onFilterChange,
  onOpenProject,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'detail'>('grid');
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stageOpen, setStageOpen] = useState<boolean>(false);

  const filteredProjects = projects.filter((p) => {
    const matchesCat = filterCategory === 'all' || p.category === filterCategory;
    const titleMatch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const stackMatch = p.stack.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && (titleMatch || stackMatch);
  });

  const currentProject = projects[activeProjectIndex] || projects[0];

  const getVirtualFiles = (p: Project): VirtualFile[] => [
    { name: 'README.md', kind: 'md' },
    { name: 'screenshots', kind: 'dir' },
    { name: 'stack.json', kind: 'json' },
    p.category === 'web'
      ? { name: 'Live Demo.url', kind: 'url' }
      : { name: 'app-release.apk', kind: 'apk' },
  ];

  const virtualFiles = currentProject ? getVirtualFiles(currentProject) : [];

  const handleOpenFolder = (index: number) => {
    playWindowsSound('open');
    setActiveProjectIndex(index);
    setActiveCardIndex(0);
    setViewMode('detail');
    setStageOpen(false);

    const proj = projects[index];
    if (proj) {
      notch.show({
        title: `Opened ${proj.title}`,
        subtitle: `${proj.category.toUpperCase()} Application Project`,
      });
      onOpenProject?.(proj);
    }
  };

  const handleBackToGrid = () => {
    playWindowsSound('click');
    setViewMode('grid');
  };

  useEffect(() => {
    if (viewMode === 'detail') {
      const timer = setTimeout(() => setStageOpen(true), 60);
      return () => clearTimeout(timer);
    }
  }, [viewMode, activeProjectIndex]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (viewMode !== 'detail') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        playWindowsSound('click');
        setActiveCardIndex((prev) => Math.min(virtualFiles.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        playWindowsSound('click');
        setActiveCardIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleBackToGrid();
      }
    },
    [viewMode, virtualFiles.length]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleLaunchLink = (url: string, title: string) => {
    playWindowsSound('click');
    notch.show({ title: `Launching ${title}`, subtitle: url });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col h-full w-full select-none text-[var(--win-text-primary)] bg-transparent">
      {/* 1. Windows 11 24H2 File Explorer Tab Strip (Mica Alt feel) */}
      <div
        className="flex items-end gap-1 px-2 pt-1.5 border-b border-[var(--win-card-stroke-default)] shrink-0"
        style={{ backgroundColor: 'var(--win-mica-alt-active-bg)' }}
      >
        <div className="flex items-center gap-2 px-3 h-8 rounded-t-[8px] bg-[var(--win-layer-bg)] border-t border-x border-[var(--win-card-stroke-default)] text-xs font-normal text-[var(--win-text-primary)] max-w-[200px]">
          <img src="/icons/win11/explorer.png" alt="" className="w-3.5 h-3.5 object-contain shrink-0" />
          <span className="truncate">
            {viewMode === 'detail' && currentProject ? currentProject.title.split('—')[0].trim() : 'Projects'}
          </span>
        </div>
        <button
          onClick={handleBackToGrid}
          className="w-7 h-7 mb-0.5 rounded-[4px] flex items-center justify-center text-[var(--win-text-secondary)] hover:bg-[var(--win-subtle-fill-hover)] cursor-pointer"
          title="Projects Home"
          aria-label="New tab"
        >
          <Plus size={13} />
        </button>
      </div>

      {/* 2. Address & Search Bar */}
      <ProjectsToolbar
        viewMode={viewMode}
        currentProject={currentProject}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onBackToGrid={handleBackToGrid}
        onRefresh={() => {
          playWindowsSound('click');
          setStageOpen(false);
          setTimeout(() => setStageOpen(true), 50);
        }}
      />

      {/* 3. Main Explorer Area: Left Navigation Pane + Content Workspace */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Navigation Pane */}
        <aside className="w-44 p-2 border-r border-[var(--win-card-stroke-default)] hidden md:flex flex-col gap-0.5 shrink-0 bg-[var(--win-card-bg-secondary)]">
          {[
            { id: 'all' as const, label: 'All projects', icon: <FolderKanban size={14} /> },
            { id: 'web' as const, label: 'Web apps', icon: <Globe size={14} /> },
            { id: 'mobile' as const, label: 'Mobile apps', icon: <Smartphone size={14} /> },
          ].map((nav) => {
            const active = filterCategory === nav.id && viewMode === 'grid';
            return (
              <button
                key={nav.id}
                onClick={() => {
                  playWindowsSound('click');
                  onFilterChange?.(nav.id);
                  setViewMode('grid');
                }}
                className={`relative flex items-center gap-2.5 h-8 px-2.5 rounded-[4px] text-xs transition-colors cursor-pointer text-left ${
                  active
                    ? 'bg-[var(--win-subtle-fill-hover)] font-semibold text-[var(--win-text-primary)]'
                    : 'text-[var(--win-text-secondary)] hover:bg-[var(--win-subtle-fill-hover)] hover:text-[var(--win-text-primary)]'
                }`}
              >
                {active && (
                  <span
                    className="absolute left-0 w-[3px] h-4 rounded-full"
                    style={{ backgroundColor: 'var(--win-accent-default)' }}
                  />
                )}
                <span style={active ? { color: 'var(--win-accent-default)' } : undefined}>
                  {nav.icon}
                </span>
                <span className="truncate">{nav.label}</span>
              </button>
            );
          })}

          <div className="h-[1px] bg-[var(--win-divider-stroke)] my-1.5" />
          <div className="flex items-center gap-2 px-2.5 py-1 text-[11px] text-[var(--win-text-tertiary)]">
            <Home size={13} />
            <span>Quick access</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 text-[11px] text-[var(--win-text-tertiary)]">
            <Monitor size={13} />
            <span>This PC</span>
          </div>
        </aside>

        {/* Right Explorer Content */}
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          {/* Mobile / Compact Filter Bar */}
          {viewMode === 'grid' && (
            <div className="flex md:hidden items-center justify-between px-3 py-1.5 border-b border-[var(--win-card-stroke-default)] text-xs shrink-0">
              <div className="flex items-center gap-1.5">
                {(['all', 'web', 'mobile'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => onFilterChange?.(cat)}
                    className={`px-2.5 py-1 rounded-[4px] text-xs capitalize transition-colors cursor-pointer ${
                      filterCategory === cat
                        ? 'font-semibold'
                        : 'text-[var(--win-text-secondary)] hover:bg-[var(--win-subtle-fill-hover)]'
                    }`}
                    style={
                      filterCategory === cat
                        ? {
                            backgroundColor: 'var(--win-accent-soft)',
                            color: 'var(--win-accent-text-primary)',
                          }
                        : undefined
                    }
                  >
                    {cat === 'all' ? 'All' : cat}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[var(--win-text-tertiary)]">{filteredProjects.length} folders</span>
            </div>
          )}

          {viewMode === 'grid' ? (
            <ProjectsGrid
              projects={filteredProjects}
              lang={lang}
              onOpenFolder={(filteredIdx) => {
                const originalIndex = projects.findIndex((p) => p.slug === filteredProjects[filteredIdx].slug);
                handleOpenFolder(originalIndex >= 0 ? originalIndex : 0);
              }}
            />
          ) : (
            <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[1fr_340px] overflow-hidden">
              <ProjectStage3D
                files={virtualFiles}
                activeIndex={activeCardIndex}
                stageOpen={stageOpen}
                onSelectFile={(i) => setActiveCardIndex(i)}
              />
              <ProjectInspector
                project={currentProject}
                activeFile={virtualFiles[activeCardIndex] || virtualFiles[0]}
                activeFileIndex={activeCardIndex}
                totalFiles={virtualFiles.length}
                lang={lang}
                onBack={handleBackToGrid}
                onLaunchLink={handleLaunchLink}
              />
            </div>
          )}
        </div>
      </div>

      {/* 4. Status Bar */}
      <div className="h-6 flex items-center justify-between px-3 text-[11px] text-[var(--win-text-secondary)] border-t border-[var(--win-card-stroke-default)] bg-[var(--win-card-bg-secondary)] shrink-0">
        <span>
          {viewMode === 'grid'
            ? `${filteredProjects.length} items`
            : `${virtualFiles.length} items in folder`}
        </span>
        <span>Windows 11 File Explorer</span>
      </div>
    </div>
  );
};
