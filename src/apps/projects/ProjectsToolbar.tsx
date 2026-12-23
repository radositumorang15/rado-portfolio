'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, RotateCw, Search } from 'lucide-react';
import { Project } from '../../data/types';

interface ProjectsToolbarProps {
  viewMode: 'grid' | 'detail';
  currentProject?: Project;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onBackToGrid: () => void;
  onRefresh: () => void;
}

export const ProjectsToolbar: React.FC<ProjectsToolbarProps> = ({
  viewMode,
  currentProject,
  searchQuery,
  onSearchChange,
  onBackToGrid,
  onRefresh,
}) => {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-[var(--win-card-stroke-default)] bg-[var(--win-layer-bg)] text-xs text-[var(--win-text-primary)] shrink-0">
      <div className="flex items-center gap-0.5">
        <button
          onClick={onBackToGrid}
          disabled={viewMode === 'grid'}
          className="p-1.5 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-primary)] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          title="Back to Projects"
        >
          <ArrowLeft size={14} />
        </button>
        <button disabled className="p-1.5 rounded-[4px] text-[var(--win-text-disabled)] cursor-default" title="Forward">
          <ArrowRight size={14} />
        </button>
        <button
          onClick={onBackToGrid}
          className="p-1.5 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-primary)] transition-colors cursor-pointer"
          title="Up to Projects"
        >
          <ArrowUp size={14} />
        </button>
        <button
          onClick={onRefresh}
          className="p-1.5 rounded-[4px] hover:bg-[var(--win-subtle-fill-hover)] text-[var(--win-text-primary)] transition-colors cursor-pointer"
          title="Refresh"
        >
          <RotateCw size={13} />
        </button>
      </div>

      {/* Address Breadcrumb Bar */}
      <div className="flex items-center gap-1.5 flex-1 h-7 px-2.5 rounded-[4px] bg-[var(--win-input-bg)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-primary)] overflow-hidden text-ellipsis whitespace-nowrap">
        <img src="/icons/win11/folder.png" alt="Folder" className="w-3.5 h-3.5 object-contain shrink-0" />
        <span className="text-[var(--win-text-secondary)]">This PC</span>
        <span className="text-[var(--win-text-tertiary)]">&gt;</span>
        <button
          onClick={onBackToGrid}
          className={`hover:underline cursor-pointer ${
            viewMode === 'grid' ? 'font-semibold text-[var(--win-text-primary)]' : 'text-[var(--win-text-secondary)]'
          }`}
        >
          Projects
        </button>
        {viewMode === 'detail' && currentProject && (
          <>
            <span className="text-[var(--win-text-tertiary)]">&gt;</span>
            <span className="font-semibold text-[var(--win-text-primary)] truncate max-w-[200px]">
              {currentProject.title}
            </span>
          </>
        )}
      </div>

      {/* Search Input */}
      <div className="flex items-center gap-1.5 w-40 sm:w-48 h-7 px-2 rounded-[4px] bg-[var(--win-input-bg)] border border-[var(--win-control-stroke-default)] text-[var(--win-text-secondary)]">
        <Search size={12} className="shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search Projects"
          className="w-full bg-transparent text-[11px] text-[var(--win-text-primary)] placeholder:text-[var(--win-text-tertiary)] focus:outline-none"
        />
      </div>
    </div>
  );
};
